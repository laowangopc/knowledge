import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readUtf8 } from './helpers/content.mjs'

const deepLearning = () => readUtf8('docs/models/deep-learning.md')

test('神经网络基础解释组件、前向计算和学习反馈但不要求公式推导', () => {
  const body = deepLearning()
  for (const concept of ['输入层', '隐藏层', '输出层', '权重', '偏置', '激活函数', '前向计算', '损失函数', '反向传播']) {
    assert.match(body, new RegExp(concept))
  }
  assert.match(body, /不要求.*公式推导/)
})

test('CNN 核心架构覆盖卷积、特征图、下采样和任务头', () => {
  const body = deepLearning()
  for (const concept of ['卷积核', '局部感受野', '权重共享', '特征图', '步幅', '填充', '池化', '分类头', '检测头', '分割头']) {
    assert.match(body, new RegExp(concept))
  }
})

test('RNN 家族解释隐藏状态、门控和顺序计算边界', () => {
  const body = deepLearning()
  for (const concept of ['隐藏状态', '时间步', 'LSTM', '遗忘门', '输入门', '输出门', 'GRU', '顺序计算', '长距离依赖']) {
    assert.match(body, new RegExp(concept))
  }
})

test('Transformer 覆盖完整核心积木和三种主流结构', () => {
  const body = deepLearning()
  for (const concept of ['Token', 'Embedding', '位置信息', '多头自注意力', '前馈网络', '残差连接', '归一化', 'Encoder-only', 'Decoder-only', 'Encoder-Decoder']) {
    assert.match(body, new RegExp(concept))
  }
  for (const example of ['BERT', 'GPT', 'T5']) assert.match(body, new RegExp(example))
})

test('模型架构页给出应用工程选型表且专属总图存在', () => {
  const body = deepLearning()
  for (const dataType of ['表格', '图像', '短序列', '长文本', '图结构']) assert.match(body, new RegExp(dataType))
  for (const gate of ['输入形态', '输出形态', '数据规模', '延迟', '错误代价', '验收指标']) assert.match(body, new RegExp(gate))
  assert.match(body, /model-information-flow\.png/)
  assert.ok(existsSync('docs/public/illustrations/model-information-flow.png'))
  assert.match(body, /每个时间步都有独立输入/)
  assert.doesNotMatch(body, /h₁ → x₂/)
  assert.match(body, /每个子层分别配有残差连接与归一化/)
})

test('机器学习基础和培训基础都能进入模型架构页', () => {
  const ml = readUtf8('docs/models/ml-basics.md')
  const training = readUtf8('docs/training/foundations.md')
  for (const body of [ml, training]) assert.match(body, /\[模型核心架构\]\(\/models\/deep-learning\)/)
  assert.match(ml, /传统机器学习.*神经网络/s)
})
