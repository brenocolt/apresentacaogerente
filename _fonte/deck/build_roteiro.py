import json, sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

NOTES, OUT = sys.argv[1], sys.argv[2]
S = json.load(open(NOTES, encoding='utf-8'))
TELA = {
 'abertura': ['Slide de título sem graça (Arial, fundo branco).', 'Agenda em tópicos, também sem graça.', 'A agenda despenca, surge um alvo e sete dardos chegam um a um; nenhum acerta o centro, marcado como “META · 0 acertos”.'],
 'diagnostico': ['Pontos coloridos vagam sem rumo; entra “Estratégica”.', 'Entra “Processual”; parte dos pontos para no meio do caminho (marcados em vermelho).', 'Entra “Pessoas”; um ponto amarelo, o novo consultor, fica isolado.'],
 'estrutura': ['Sobe a base: PMBOK 8 na Inovação.', 'Sobem os quatro pilares.', 'Cai o telhado “Inovação como motor de resultados” e aparecem 2.6, 2.7 e 2.8.'],
 'pmbok': ['O círculo do ciclo de inovação se desenha com as cinco etapas.', 'Sob cada etapa aparece a área de foco do PMBOK 8.', '“Da entrega ao valor” e os números 6, 7, 5 e 40.', 'O círculo encolhe e entra o gráfico de linha de base (ilustrativo).'],
 'porte': ['Barras de prazo: P 3, M 6 e G 10 a 12 semanas.', 'As três abordagens: preditiva, adaptativa e híbrida.', 'Termo de abertura com o carimbo “sem termo, não começa” e o status de quatro linhas.'],
 'estruturacao': ['Trilha de CIEP: barra das etapas com o peso de cada uma no prazo.', 'Trilha de CIT: diagnóstico, duas rodadas de 2 semanas com o laço “validador testa” e entrega; rodadas por porte e critério de pronto.', 'Como se mede: medidor de aderência (64%, ilustrativo) à esquerda; execuções por mês de uma ferramenta (ilustrativo) e manter, melhorar ou desativar à direita.', 'Como chega a quem usa: os três treinamentos de CIEP e o repasse de 30 minutos de CIT, com dono, manual e critério de desativação.'],
 'pessoas': ['Radar da rubrica e escala Júnior, Pleno e Sênior (exemplo com 15 pontos).', 'Trilha de onboarding de quatro semanas, com o novo consultor e o mentor andando juntos.', 'Os três movimentos da cultura e a retrospectiva.'],
 'audio': ['Microfone gravando e a transcrição sendo digitada.', 'A IA preenche os seis campos do Monday e o registro é enviado.', 'Barra da meta de 90%.'],
 'funil': ['Pontuação dos escopos A, B e C com a linha de corte em 8.', 'Funil com as três perguntas; as ideias caem e seguem para seus destinos.', 'Relógio de sete dias.'],
 'okr': ['Objetivo da Batalha 1.', 'Três cartões dos resultados-chave, com anéis de meta.', 'Barras de uso de IA (Sebrae e FGV IBRE, 2026).'],
 'capacidade': ['Blocos de pontos caem nas colunas dos consultores até o limite de 5.', 'Uma nova demanda tenta o Consultor A, é recusada e encaixa no Consultor E.', 'Matriz de decisão: quem decide o quê e em quanto tempo.'],
 'expansao': ['Ferramentas do squad de CS e o gráfico de horas economizadas.', 'Mapa do Brasil acendendo a partir de Natal.', 'Régua da ficha online com as hipóteses de escopo.'],
 'mudanca': ['Escada das oito etapas de Kotter, com um ponto subindo.', 'Grade ADKAR com o ponto de bloqueio em vermelho (ilustrativo).'],
 'implantacao': ['Cronograma completo do Anexo J: 33 ações em 25 semanas, por frente, com períodos e marcos.', 'O cursor percorre a Batalha 1 (dezembro a março) e acende as ações em curso.', 'O cursor percorre a Batalha 2 (abril a junho) e aparece a remissão ao Anexo J.'],
 'perguntas': ['Volta o slide sem graça: “Perguntas?”.', 'Surge um alvo pequeno e um dardo acerta o centro.'],
}
def fmt(s): return f'{s // 60}:{s % 60:02d}'

d = Document()
sec = d.sections[0]; sec.page_width, sec.page_height = Cm(21), Cm(29.7)
sec.left_margin = sec.right_margin = Cm(2.2); sec.top_margin = sec.bottom_margin = Cm(2)
st = d.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(10.5)
st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Arial'); st.paragraph_format.space_after = Pt(4); st.paragraph_format.line_spacing = 1.15
INK, DIM, RED = RGBColor(0x15, 0x14, 0x12), RGBColor(0x6b, 0x66, 0x5f), RGBColor(0xc4, 0x32, 0x1a)

def para(text='', size=10.5, bold=False, italic=False, color=None, after=4, before=0, align=None):
    p = d.add_paragraph(); p.paragraph_format.space_after = Pt(after); p.paragraph_format.space_before = Pt(before)
    if align: p.alignment = align
    if text:
        r = p.add_run(text); r.font.size = Pt(size); r.bold = bold; r.italic = italic
        if color: r.font.color.rgb = color
    return p
def run(p, text, size=10.5, bold=False, italic=False, color=None):
    r = p.add_run(text); r.font.size = Pt(size); r.bold = bold; r.italic = italic
    if color: r.font.color.rgb = color
    return r
def fixw(tb, ws):
    tb.autofit = False
    tblPr = tb._tbl.tblPr; lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)
    grid = tb._tbl.tblGrid
    for j, gc in enumerate(grid.findall(qn('w:gridCol'))): gc.set(qn('w:w'), str(int(ws[j] * 567)))
    for row in tb.rows:
        for j, w in enumerate(ws): row.cells[j].width = Cm(w)
def shade(cell, hexc):
    tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), hexc); tcPr.append(sh)

para('Roteiro de apresentação', 20, True, color=INK, after=2)
para('Proposta de Gestão · Gerência de Inovação 2027.1 · Breno Colt', 11, color=DIM, after=10)

total = sum(s['sec'] for s in S)
para('Como usar', 13, True, before=4)
for t in [
    f'Tempo alvo: {fmt(total)} de 10:00, com cerca de {600 - total} segundos de folga. São {len(S)} cenas e {sum(len(s["notes"]) for s in S)} cliques.',
    'Abra o arquivo “Apresentação - Gerência de Inovação 2027.1.html” no Google Chrome. Ele funciona sem internet. Espere a barra de carregamento terminar.',
    'Aperte F para tela cheia. Se o notebook estiver em tela estendida, aperte P para abrir as notas numa janela separada e arraste essa janela para a tela do notebook. Se estiver espelhado, use N para ver as notas no rodapé, só para ensaiar.',
    'Nas notas aparecem a fala de cada clique, o cronômetro (começa no primeiro clique) e se você está adiantado ou atrasado em relação ao alvo da cena.',
    'O som começa desligado. M liga e desliga. A tecla “.” deixa a tela preta, útil durante as perguntas. A tecla O mostra todas as cenas e serve para voltar a uma cena específica na sabatina.',
]:
    p = para(t, after=3); p.style = d.styles['List Bullet']

para('Teclas', 13, True, before=8)
keys = [('→, espaço ou clique', 'avança um passo'), ('←', 'volta um passo'), ('F', 'tela cheia'), ('N / P', 'notas no rodapé / em outra janela'), ('O', 'todas as cenas, para pular'), ('.', 'tela preta'), ('M', 'som'), ('A', 'passa sozinho (só para ensaio)')]
tb = d.add_table(rows=0, cols=2); tb.alignment = WD_TABLE_ALIGNMENT.LEFT
for k, v in keys:
    c = tb.add_row().cells; c[0].width = Cm(4.5); c[1].width = Cm(12)
    c[0].paragraphs[0].add_run(k).bold = True; c[1].paragraphs[0].add_run(v)
fixw(tb, [4.5, 12])

para('Mapa do tempo', 13, True, before=10)
tb = d.add_table(rows=1, cols=5); tb.style = 'Table Grid'
hd = ['#', 'Cena', 'Cliques', 'Tempo', 'Acumulado']
for i, h in enumerate(hd):
    c = tb.rows[0].cells[i]; c.paragraphs[0].add_run(h).bold = True; shade(c, 'F4EFE3')
acc = 0
for i, s in enumerate(S, 1):
    acc += s['sec']; c = tb.add_row().cells
    for j, v in enumerate([str(i), s['title'], str(len(s['notes'])), fmt(s['sec']), fmt(acc)]): c[j].paragraphs[0].add_run(v)
fixw(tb, [1, 8.6, 2, 2, 2.4])

para('Se o tempo apertar', 13, True, before=10)
for t in [
    'Atrasado mais de 20 segundos ao chegar na cena 8 (registro por áudio): no passo 2, diga só “a IA preenche os seis campos e a pessoa só confere”, sem listar os campos.',
    'Na cena 4 (PMBOK), o passo 4 da linha de base pode virar uma frase: “toda demanda nasce com linha de base e é comparada com a meta depois”.',
    'Na cena 6 (Estruturação), o passo 3 pode virar: “escopo se mede pela aderência; ferramenta, por horas economizadas e uso”.',
    'Na cena 12 (Expansão), no passo 1 diga só “cada ferramenta tem sua medida, como horas economizadas” e avance.',
    'Na cena 13 (Mudança), uma frase por passo basta. Na cena 14 (Implantação), os passos 2 e 3 podem virar “a Batalha 1 implanta e a Batalha 2 mede e ajusta; o detalhe está no Anexo J”. Nunca corte o agradecimento da cena 15.',
]:
    p = para(t, after=3); p.style = d.styles['List Bullet']

d.add_page_break()
para('Roteiro cena a cena', 16, True, after=6)
acc = 0
for i, s in enumerate(S, 1):
    a0 = acc; acc += s['sec']
    p = para('', before=10, after=2); run(p, f'{i}. {s["title"]}', 13, True, color=INK); run(p, f'   {fmt(a0)} – {fmt(acc)}  ·  {len(s["notes"])} clique{"s" if len(s["notes"]) > 1 else ""}', 10, color=DIM)
    if s['sect']: para('Seção ' + s['sect'], 9, italic=True, color=DIM, after=3)
    for b, n in enumerate(s['notes']):
        tela = TELA[s['id']][b]
        p = para('', after=1, before=3); run(p, f'Clique {b + 1}  ', 10, True, color=RED); run(p, 'Na tela: ', 10, True, color=DIM); run(p, tela, 10, color=DIM)
        lines = n.split('\n')
        fala = [l for l in lines if not (l.startswith('(') and l.endswith(')'))]
        dirs = [l for l in lines if l.startswith('(') and l.endswith(')')]
        for dl in dirs:
            para(dl, 10, italic=True, color=DIM, after=1)
        if fala:
            p = para(' '.join(fala), 11, after=4); p.paragraph_format.left_indent = Cm(0.6)

para('Antes de enviar', 13, True, before=14)
for t in [
    'O edital pede o link do Canva dos slides até 23h59 de 14/12, para o mesmo e-mail do desafio, com o assunto “Slides desafio - PSGI 2026.2”.',
    'Para isso, importe no Canva o arquivo “Slides para o Canva - Gerência de Inovação 2027.1.pdf” (27 telas, versão estática da apresentação) e envie o link. No dia, apresente pelo arquivo HTML.',
    'Leve o HTML em um pendrive e no notebook. Teste no projetor da sala antes, com F para tela cheia.',
]:
    p = para(t, after=3); p.style = d.styles['List Bullet']

d.save(OUT); print('ok', OUT)
