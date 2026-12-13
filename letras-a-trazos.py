# Uso (una vez, solo si cambian los textos de los dibujos): pip install fonttools uharfbuzz brotli, y en la misma carpeta
# DancingScript[wght].ttf de github.com/google/fonts (ofl/dancingscript) como dancing.ttf y web/fuentes/lexend.woff2.
# Escribe trazos.json, que se renombra a dibujos-letras.json.
# Convierte los textos de los dibujos en trazos, con el mismo modelado que haría el navegador,
# para que se vean igual en todos los aparatos (un SVG usado como imagen no puede cargar letras de la web).
import json, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

def fija(origen, peso, destino):
    f = TTFont(origen); f.flavor = None
    f = instancer.instantiateVariableFont(f, {'wght': peso}) if 'fvar' in f else f
    f.save(destino); return destino

out = {}
for fichero, peso, textos in [('dancing.ttf', 400, [('Lesson plan', 46), ('A+', 20)]), ('lexend.woff2', 700, [('A', 34)])]:
    ttf = fija(fichero, peso, fichero.split('.')[0] + f'-{peso}.ttf')
    face = hb.Face(hb.Blob.from_file_path(ttf)); font = hb.Font(face)
    tt = TTFont(ttf); gs = tt.getGlyphSet(); order = tt.getGlyphOrder()
    for texto, tam in textos:
        buf = hb.Buffer(); buf.add_str(texto); buf.guess_segment_properties(); hb.shape(font, buf)
        k = tam / face.upem; x = 0; pen = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            gs[order[info.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, (x + pos.x_offset) * k, -pos.y_offset * k)))
            x += pos.x_advance
        out[texto] = {'d': pen.getCommands(), 'ancho': round(x * k, 1)}
json.dump(out, open('trazos.json', 'w'), ensure_ascii=False, indent=0)
for t, v in out.items(): print(t, v['ancho'], len(v['d']))
