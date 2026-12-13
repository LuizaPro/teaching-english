# Prepara profe.png a partir de la imagen de Higgsfield: quita el fondo blanco, pone la piel un poco más morena,
# cambia el collar dorado por uno plateado con corazón y recorta. Uso (la última vez):
# powershell -File recortar-profe.ps1 -Entrada <imagen.png> -Salida profe.png -CorteAbajo 1000 -Alto 480 -CorazonX 437 -CorazonY 664
param([string]$Entrada, [string]$Salida, [int]$CorteAbajo, [int]$Alto, [int]$CorazonX, [int]$CorazonY)
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class Recorte {
  // Quita el fondo blanco que toca los bordes de arriba, izquierda y derecha (no el de abajo, para no entrar en la blusa).
  public static void Hacer(string entrada, string salida, int corteAbajo, int alto, int cx, int cy) {
    var src = new Bitmap(entrada);
    for (int y = 0; y < src.Height; y++) for (int x = 0; x < src.Width; x++) {
      var c = src.GetPixel(x, y); float tono = c.GetHue(), sa = c.GetSaturation(), v = c.GetBrightness();
      bool collar = Math.Abs(x - cx) < 70 && y > cy - 70 && y < cy + 20 && tono >= 35 && tono <= 58 && sa > 0.35;
      if (collar) { int l = (int)(0.3 * c.R + 0.59 * c.G + 0.11 * c.B); int g = Math.Min(255, l / 2 + 120); src.SetPixel(x, y, Color.FromArgb(c.A, g, g, Math.Min(255, g + 8))); }
      else if (tono >= 8 && tono <= 34 && sa > 0.25 && v > 0.45) src.SetPixel(x, y, Color.FromArgb(c.A, (int)(c.R * 0.97), (int)(c.G * 0.925), (int)(c.B * 0.88)));
    }
    using (var g = Graphics.FromImage(src)) {
      g.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
      var puntos = new List<PointF>();
      for (int k = 0; k < 64; k++) { double t = 2 * Math.PI * k / 64; puntos.Add(new PointF((float)(cx + 1.25 * 16 * Math.Pow(Math.Sin(t), 3)), (float)(cy + 6 - 1.25 * (13 * Math.Cos(t) - 5 * Math.Cos(2 * t) - 2 * Math.Cos(3 * t) - Math.Cos(4 * t))))); }
      g.FillPolygon(new SolidBrush(Color.FromArgb(214, 218, 226)), puntos.ToArray());
      g.DrawPolygon(new Pen(Color.FromArgb(160, 166, 178), 1.5f), puntos.ToArray());
    }
    int w = src.Width - 8, h = Math.Min(src.Height, corteAbajo) - 4;
    var bmp = src.Clone(new Rectangle(4, 4, w, h), PixelFormat.Format32bppArgb); // fuera el marco de 4 px que a veces trae la imagen
    var d = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
    var px = new byte[d.Stride * h]; Marshal.Copy(d.Scan0, px, 0, px.Length);
    Func<int,int> min = i => Math.Min(px[i], Math.Min(px[i+1], px[i+2]));
    var fondo = new bool[w * h]; var cola = new Queue<int>();
    Action<int,int> sembrar = (x, y) => { int k = y * w + x; if (!fondo[k] && min(y * d.Stride + x * 4) >= 232) { fondo[k] = true; cola.Enqueue(k); } };
    for (int x = 0; x < w; x++) sembrar(x, 0);
    for (int y = 0; y < h; y++) { sembrar(0, y); sembrar(w - 1, y); }
    while (cola.Count > 0) { int k = cola.Dequeue(), x = k % w, y = k / w;
      if (x > 0) sembrar(x - 1, y); if (x < w - 1) sembrar(x + 1, y); if (y > 0) sembrar(x, y - 1); if (y < h - 1) sembrar(x, y + 1); }
    var porCol = new int[w]; var porFila = new int[h];
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
      int k = y * w + x, i = y * d.Stride + x * 4;
      if (fondo[k]) { px[i + 3] = 0; continue; }
      bool borde = (x > 0 && fondo[k - 1]) || (x < w - 1 && fondo[k + 1]) || (y > 0 && fondo[k - w]) || (y < h - 1 && fondo[k + w]);
      if (borde) { int m = min(i); if (m > 190) px[i + 3] = (byte)(255 * (255 - m) / 65); }
      porCol[x]++; porFila[y]++;
    }
    int x0 = 0, x1 = w - 1, y0 = 0, y1 = h - 1;
    while (porCol[x0] < 4) x0++; while (porCol[x1] < 4) x1--; while (porFila[y0] < 4) y0++; while (porFila[y1] < 4) y1--;
    Marshal.Copy(px, 0, d.Scan0, px.Length); bmp.UnlockBits(d);
    var caja = new Rectangle(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    int ancho = (int)Math.Round((double)caja.Width * alto / caja.Height);
    var fin = new Bitmap(ancho, alto, PixelFormat.Format32bppArgb);
    using (var g = Graphics.FromImage(fin)) { g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic; g.PixelOffsetMode = System.Drawing.Drawing2D.PixelOffsetMode.HighQuality; g.DrawImage(bmp, new Rectangle(0, 0, ancho, alto), caja, GraphicsUnit.Pixel); }
    fin.Save(salida, ImageFormat.Png);
    Console.WriteLine("caja " + caja + " -> " + ancho + "x" + alto);
  }
}
"@
[Recorte]::Hacer($Entrada, $Salida, $CorteAbajo, $Alto, $CorazonX, $CorazonY)
