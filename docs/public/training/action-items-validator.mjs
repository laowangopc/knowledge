// 本站原创离线练习：node --test action-items-validator.mjs
// 仅检查结构与日期，不提取会议内容，不检查证据真实性，不联网。
import assert from 'node:assert/strict';
import { test } from 'node:test';

const fields = ['task', 'owner', 'deadline', 'evidence'];
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function validate(items) {
  if (!Array.isArray(items)) throw new TypeError('输入必须为数组');
  return items.map((item, index) => {
    const errors = [];
    const add = (field, reason) => errors.push({ row: index + 1, field, reason });
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      add('*', '记录必须为对象');
      return { row: index + 1, ok: false, errors };
    }
    for (const field of fields) if (!Object.hasOwn(item, field)) add(field, '缺少字段');
    for (const field of Object.keys(item)) if (!fields.includes(field)) add(field, '额外字段');
    for (const field of ['task', 'evidence']) {
      if (Object.hasOwn(item, field) && !nonempty(item[field])) add(field, '必须为非空字符串');
    }
    if (Object.hasOwn(item, 'owner') && item.owner !== null && !nonempty(item.owner)) add('owner', '必须为非空字符串或 null');
    if (Object.hasOwn(item, 'deadline') && item.deadline !== null && !validDate(item.deadline)) add('deadline', '必须为有效 YYYY-MM-DD 日期或 null');
    return { row: index + 1, ok: errors.length === 0, errors };
  });
}
const good = () => ({ task: '整理初稿', owner: '角色甲', deadline: null, evidence: '角色甲整理初稿，截止时间未定。' });
test('DEV-01 合法样本', () => assert.equal(validate([good()])[0].ok, true));
test('DEV-02 允许未知负责人和日期', () => assert.equal(validate([{ ...good(), owner: null }])[0].ok, true));
test('DEV-03 拒绝不存在的日期', () => assert.equal(validate([{ ...good(), deadline: '2026-02-30' }])[0].errors[0].field, 'deadline'));
test('DEV-04 拒绝空任务', () => assert.equal(validate([{ ...good(), task: ' ' }])[0].ok, false));
test('DEV-05 拒绝缺少证据字段', () => { const value = good(); delete value.evidence; assert.equal(validate([value])[0].ok, false); });
test('DEV-06 拒绝负责人类型错误', () => assert.equal(validate([{ ...good(), owner: 42 }])[0].ok, false));
test('DEV-07 拒绝额外字段', () => assert.equal(validate([{ ...good(), unexpected: true }])[0].ok, false));
test('DEV-08 好坏记录分别处理', () => assert.deepEqual(validate([good(), null, { ...good(), task: '' }]).map(x => x.ok), [true, false, false]));
test('有效闰日与非法日期格式', () => {
  assert.equal(validate([{ ...good(), deadline: '2024-02-29' }])[0].ok, true);
  for (const deadline of ['2025-02-29', '2026-13-01', '2026-1-01', 20260920]) assert.equal(validate([{ ...good(), deadline }])[0].ok, false);
});
test('拒绝非数组顶层输入', () => assert.throws(() => validate({}), TypeError));
