from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path("docs/public/bitmaps")
OUT.mkdir(parents=True, exist_ok=True)

FONT = Path("C:/Windows/Fonts/simhei.ttf")


def font(size):
    return ImageFont.truetype(str(FONT), size)


INK = "#132238"
MUTED = "#526174"
BLUE = "#1476ff"
TEAL = "#08a6b6"
CYAN = "#41c7e8"
LINE = "#b9e9f7"
BG = "#f4fbff"
CARD = "#ffffff"


def rounded(draw, box, radius, fill, outline=None, width=2):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def text_center(draw, xy, text, fnt, fill=INK):
    draw.text(xy, text, font=fnt, fill=fill, anchor="mm")


def text_left(draw, xy, text, fnt, fill=INK):
    draw.text(xy, text, font=fnt, fill=fill, anchor="la")


def gradient_bg(w=1600, h=900):
    img = Image.new("RGB", (w, h), "#ffffff")
    pix = img.load()
    for y in range(h):
        for x in range(w):
            t = (x / w * 0.45 + y / h * 0.55)
            r = int(255 * (1 - t) + 237 * t)
            g = int(255 * (1 - t) + 255 * t)
            b = int(255 * (1 - t) + 253 * t)
            pix[x, y] = (r, g, b)
    draw = ImageDraw.Draw(img)
    draw.ellipse((1210, -80, 1510, 220), fill="#d8f7ff")
    draw.ellipse((1250, 640, 1660, 1050), fill="#d5faf7")
    return img, draw


def save(img, name):
    img.save(OUT / name, optimize=True)


def arrow(draw, start, end, fill=CYAN, width=6):
    draw.line((start, end), fill=fill, width=width)
    x1, y1 = start
    x2, y2 = end
    if x2 >= x1:
        pts = [(x2, y2), (x2 - 18, y2 - 10), (x2 - 18, y2 + 10)]
    else:
        pts = [(x2, y2), (x2 + 18, y2 - 10), (x2 + 18, y2 + 10)]
    draw.polygon(pts, fill=fill)


def ai_decision_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "AI 需求判断看板", font(48), INK)
    text_left(d, (90, 128), "从业务目标到技术路线：先判断输出、证据、动作和风险，再决定模型方案。", font(26), MUTED)
    cols = [
        ("业务目标", "省时 / 增收 / 降险", BLUE),
        ("输入数据", "文本 / 图像 / 表格 / 日志", TEAL),
        ("输出形态", "类别 / 证据 / 内容 / 动作", BLUE),
        ("错误代价", "误报 / 漏报 / 越权", TEAL),
        ("验收方式", "评估集 / 人工 / 灰度", BLUE),
    ]
    x = 90
    for title, desc, color in cols:
        rounded(d, (x, 230, x + 255, 405), 32, CARD, LINE, 3)
        text_center(d, (x + 127, 290), title, font(34), color)
        text_center(d, (x + 127, 350), desc, font(23), MUTED)
        x += 295
    for sx in [345, 640, 935, 1230]:
        arrow(d, (sx, 318), (sx + 45, 318), CYAN, 5)
    rounded(d, (180, 590, 1420, 730), 34, BLUE, None, 0)
    text_center(d, (800, 635), "PM 关键问法", font(34), "#ffffff")
    text_center(d, (800, 685), "到底是分类、检索、生成、预测、推荐、规划，还是自动化决策？", font(30), "#ffffff")
    save(img, "ai-decision-board.png")


def rag_agent_map():
    img, d = gradient_bg()
    text_left(d, (90, 70), "RAG / 微调 / Agent 决策图", font(48), INK)
    text_left(d, (90, 128), "三者解决不同问题：知识更新、输出习惯、多步行动，不应混成一个“大模型方案”。", font(26), MUTED)
    items = [
        ("RAG", "知识更新快\n需要引用证据\n私有知识库问答", BLUE),
        ("微调", "稳定格式\n领域表达习惯\n固定任务风格", TEAL),
        ("Agent", "多步任务\n工具调用\n状态与回退", BLUE),
    ]
    xs = [130, 590, 1050]
    for x, (title, body, color) in zip(xs, items):
        rounded(d, (x, 225, x + 360, 500), 36, CARD, LINE, 3)
        text_center(d, (x + 180, 300), title, font(46), color)
        for i, line in enumerate(body.split("\n")):
            text_center(d, (x + 180, 370 + i * 44), line, font(26), MUTED)
    arrow(d, (490, 360), (590, 360), CYAN, 6)
    arrow(d, (950, 360), (1050, 360), CYAN, 6)
    rounded(d, (250, 625, 1350, 735), 34, "#f8fcff", LINE, 3)
    text_center(d, (800, 680), "判断顺序：先补知识，再控输出，最后才让系统行动", font(36), BLUE)
    save(img, "rag-agent-decision-map.png")


def cv_measurement_map():
    img, d = gradient_bg()
    text_left(d, (90, 70), "计算机视觉：识别与测量的分界", font(48), INK)
    text_left(d, (90, 128), "视觉项目要先判断：只是识别目标，还是要输出可校验的位移、应变、速度和误差。", font(26), MUTED)
    cards = [
        ("定性视觉", "分类 / 检测 / 分割 / OCR", "识别“是什么、在哪里”"),
        ("DIC", "位移场 / 应变场 / 裂纹扩展", "测量“变形多少”"),
        ("PIV", "速度场 / 涡结构 / 流体实验", "测量“流动多快”"),
    ]
    x = 105
    for title, sub, note in cards:
        rounded(d, (x, 220, x + 410, 530), 36, CARD, LINE, 3)
        text_center(d, (x + 205, 300), title, font(42), BLUE)
        text_center(d, (x + 205, 360), sub, font(25), MUTED)
        text_center(d, (x + 205, 455), note, font(30), TEAL)
        x += 490
    rounded(d, (260, 650, 1340, 755), 34, BLUE, None, 0)
    text_center(d, (800, 705), "选型关键：输出是标签、框、mask，还是连续物理量场？", font(36), "#ffffff")
    save(img, "cv-measurement-map.png")


def mcp_skill_bitmap():
    img, d = gradient_bg()
    text_left(d, (90, 70), "MCP / Skill 接入判断图", font(48), INK)
    text_left(d, (90, 128), "MCP 解决系统连接，Skill 沉淀岗位流程，Agent 负责按目标组织执行。", font(26), MUTED)
    steps = [
        ("接系统", "是否需要外部数据\n是否有权限边界"),
        ("定动作", "只读 / 可写 / 可外发\n哪些必须确认"),
        ("沉流程", "岗位步骤是否稳定\n是否能复用检查清单"),
        ("控风险", "日志 / 审计 / 转人工\n失败后能否回退"),
    ]
    x = 110
    for i, (title, body) in enumerate(steps):
        rounded(d, (x, 235, x + 300, 520), 36, CARD, LINE, 3)
        text_center(d, (x + 150, 310), title, font(40), BLUE if i % 2 == 0 else TEAL)
        for j, line in enumerate(body.split("\n")):
            text_center(d, (x + 150, 390 + j * 48), line, font(25), MUTED)
        x += 370
    for sx in [410, 780, 1150]:
        arrow(d, (sx, 375), (sx + 70, 375), CYAN, 6)
    rounded(d, (270, 650, 1330, 760), 34, "#f8fcff", LINE, 3)
    text_center(d, (800, 705), "没有稳定岗位流程，不要急着包装成 Skill；没有权限边界，不要放开 Agent 执行。", font(33), BLUE)
    save(img, "mcp-skill-selection-board.png")


def tech_selection_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "AI 技术选型速查", font(48), INK)
    text_left(d, (90, 128), "先看输出形态和错误代价，再选规则、机器学习、RAG、LLM、Agent 或知识图谱。", font(26), MUTED)
    rows = [
        ("类别/概率", "分类模型 / 视觉检测", "看误报、漏报、阈值"),
        ("证据/引用", "搜索 / Embedding / RAG", "看来源、覆盖率、召回"),
        ("草稿/内容", "LLM / 模板 / 微调", "看事实性、格式、人工通过率"),
        ("步骤/动作", "规划 / Agent / MCP", "看权限、日志、人工确认"),
    ]
    y = 220
    for i, (out, route, check) in enumerate(rows):
        color = BLUE if i % 2 == 0 else TEAL
        rounded(d, (120, y, 1480, y + 110), 28, CARD, LINE, 3)
        text_center(d, (275, y + 55), out, font(31), color)
        arrow(d, (430, y + 55), (510, y + 55), CYAN, 5)
        text_center(d, (760, y + 55), route, font(31), INK)
        arrow(d, (1010, y + 55), (1090, y + 55), CYAN, 5)
        text_center(d, (1280, y + 55), check, font(29), MUTED)
        y += 135
    rounded(d, (270, 785, 1330, 850), 28, BLUE, None, 0)
    text_center(d, (800, 818), "不要先问“用哪个模型”，先问“输出是什么、错了怎么办、怎么验收”。", font(30), "#ffffff")
    save(img, "tech-selection-board.png")


def learning_roadmap_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "AI 学习路线：非算法人员版", font(48), INK)
    text_left(d, (90, 128), "目标不是推公式，而是知道边界、会问问题、能判断方案是否靠谱。", font(26), MUTED)
    steps = [
        ("01 AI 是什么", "智能体 / 环境 / 目标"),
        ("02 搜索与规划", "路径 / 任务 / 多步执行"),
        ("03 机器学习", "数据 / 标签 / 泛化"),
        ("04 不确定性", "概率 / 置信度 / 阈值"),
        ("05 LLM 与 Agent", "Token / RAG / 工具"),
        ("06 评估与风险", "指标 / 兜底 / 人工介入"),
    ]
    positions = [(120, 230), (560, 230), (1000, 230), (120, 530), (560, 530), (1000, 530)]
    for i, ((title, body), (x, y)) in enumerate(zip(steps, positions)):
        rounded(d, (x, y, x + 360, y + 190), 32, CARD, LINE, 3)
        text_center(d, (x + 180, y + 70), title, font(32), BLUE if i % 2 == 0 else TEAL)
        text_center(d, (x + 180, y + 125), body, font(25), MUTED)
    for sx, sy, ex, ey in [(480, 325, 560, 325), (920, 325, 1000, 325), (480, 625, 560, 625), (920, 625, 1000, 625)]:
        arrow(d, (sx, sy), (ex, ey), CYAN, 5)
    rounded(d, (585, 455, 1015, 500), 20, "#f8fcff", LINE, 2)
    text_center(d, (800, 477), "先建立系统观，再进入模型与评估", font(24), TEAL)
    save(img, "learning-roadmap-board.png")


def evaluation_risk_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "AI 上线验收闭环", font(48), INK)
    text_left(d, (90, 128), "Demo 不是上线标准。上线前必须有评估集、指标门槛、失败样本和兜底策略。", font(26), MUTED)
    steps = [
        ("评估集", "真实样本\n边界样本\n失败样本"),
        ("指标门槛", "准确率\n召回率/F1\n人工通过率"),
        ("失败分析", "误报/漏报\n幻觉/越权\n数据漂移"),
        ("兜底机制", "拒答\n转人工\n二次确认"),
        ("灰度观察", "延迟\n成本\n投诉/接管率"),
    ]
    x = 80
    for i, (title, body) in enumerate(steps):
        rounded(d, (x, 245, x + 270, 560), 32, CARD, LINE, 3)
        text_center(d, (x + 135, 318), title, font(34), BLUE if i % 2 == 0 else TEAL)
        for j, line in enumerate(body.split("\n")):
            text_center(d, (x + 135, 395 + j * 44), line, font(25), MUTED)
        if i < 4:
            arrow(d, (x + 270, 400), (x + 335, 400), CYAN, 5)
        x += 305
    rounded(d, (260, 685, 1340, 780), 34, "#f8fcff", LINE, 3)
    text_center(d, (800, 733), "高风险、低置信、无证据、不可逆动作：必须进入人工确认或拒答。", font(33), BLUE)
    save(img, "evaluation-risk-board.png")


def agent_architecture_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "Agent 架构：不是聊天窗口", font(48), INK)
    text_left(d, (90, 128), "Agent 是目标、上下文、工具、状态、记忆、权限和评估组成的执行系统。", font(26), MUTED)
    items = [
        ("目标", 145, 405), ("上下文", 425, 405), ("工具/MCP", 705, 405), ("记忆", 985, 405), ("权限", 1265, 405),
        ("评估", 425, 625), ("状态", 705, 625), ("人工接管", 985, 625),
    ]
    for _, x, y in items:
        d.line((800, 300, x, y - 52), fill="#8edff2", width=4)
    rounded(d, (620, 210, 980, 300), 32, BLUE, None, 0)
    text_center(d, (800, 255), "Agent 执行者", font(38), "#ffffff")
    for label, x, y in items:
        rounded(d, (x - 115, y - 48, x + 115, y + 48), 24, CARD, LINE, 3)
        text_center(d, (x, y), label, font(30), BLUE if label in ["工具/MCP", "评估", "人工接管"] else INK)
    rounded(d, (260, 785, 1340, 850), 28, TEAL, None, 0)
    text_center(d, (800, 818), "判断是否需要 Agent：是否必须多步执行、调用工具、维护状态并处理失败？", font(30), "#ffffff")
    save(img, "agent-architecture-board.png")


def llm_training_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "LLM 能力形成链路", font(48), INK)
    text_left(d, (90, 128), "预训练学语言和知识分布，后训练学指令习惯，RAG 补私有知识，Agent 扩展行动能力。", font(26), MUTED)
    steps = [
        ("数据", "清洗 / 去重 / 安全"),
        ("Token", "文本切片"),
        ("预训练", "预测下一个 token"),
        ("SFT / RLHF", "指令与偏好"),
        ("RAG / 微调", "知识与行为适配"),
        ("Agent", "工具与多步执行"),
    ]
    x = 80
    for i, (title, body) in enumerate(steps):
        rounded(d, (x, 260, x + 220, 470), 28, CARD, LINE, 3)
        text_center(d, (x + 110, 330), title, font(31), BLUE if i % 2 == 0 else TEAL)
        text_center(d, (x + 110, 395), body, font(23), MUTED)
        if i < 5:
            arrow(d, (x + 220, 365), (x + 270, 365), CYAN, 5)
        x += 250
    rounded(d, (220, 650, 1380, 770), 34, "#f8fcff", LINE, 3)
    text_center(d, (800, 700), "PM 边界：LLM 擅长语言任务，但不会自动知道私有知识，也不会天然可靠执行动作。", font(32), BLUE)
    save(img, "llm-training-board.png")


def kg_rag_board():
    img, d = gradient_bg()
    text_left(d, (90, 70), "知识图谱 / 向量库 / RAG / Agent", font(48), INK)
    text_left(d, (90, 128), "四者不是替代关系：向量库找相似文本，知识图谱表达关系，RAG 组织证据，Agent 调用流程。", font(26), MUTED)
    nodes = [
        ("文档", 220, 300, BLUE),
        ("向量库", 520, 300, TEAL),
        ("知识图谱", 880, 300, BLUE),
        ("RAG", 680, 535, TEAL),
        ("LLM", 1010, 535, BLUE),
        ("Agent", 1330, 535, TEAL),
    ]
    for label, x, y, color in nodes:
        rounded(d, (x - 130, y - 55, x + 130, y + 55), 28, CARD, LINE, 3)
        text_center(d, (x, y), label, font(32), color)
    for a, b in [((350, 300), (390, 300)), ((650, 300), (750, 300)), ((600, 355), (680, 480)), ((880, 355), (760, 480)), ((810, 535), (880, 535)), ((1140, 535), (1200, 535))]:
        arrow(d, a, b, CYAN, 5)
    rounded(d, (250, 710, 1350, 805), 32, "#f8fcff", LINE, 3)
    text_center(d, (800, 758), "选型问法：是要找相似资料、解释实体关系、生成带证据回答，还是驱动外部动作？", font(31), BLUE)
    save(img, "kg-rag-board.png")


if __name__ == "__main__":
    ai_decision_board()
    rag_agent_map()
    cv_measurement_map()
    mcp_skill_bitmap()
    tech_selection_board()
    learning_roadmap_board()
    evaluation_risk_board()
    agent_architecture_board()
    llm_training_board()
    kg_rag_board()
    print(f"Generated bitmap infographics in {OUT}")
