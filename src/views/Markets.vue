<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产品与场景</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产品与应用</h1>
            <p>
              天津的零部件谱系覆盖整车制造全流程：车身与底盘、新能源三电、动力总成、
              智能网联与内外饰。按「装在哪」分组来看。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 场景大卡 -->
      <div class="scg">
        <div v-for="s in SCENESX" :key="s.name" class="scb">
          <div class="scb-hd">
            <span class="ic"><QxIcon :name="s.icon" /></span>
            <div>
              <strong>{{ s.name }}</strong>
              <small>{{ s.desc }}</small>
            </div>
          </div>
          <ul>
            <li v-for="it in s.items" :key="it">
              <QxIcon name="check" />{{ it }}
            </li>
          </ul>
        </div>
      </div>

      <!-- 产品谱系表 -->
      <div class="cat">
        <div class="cat-hd">
          <span class="sec-no">产品谱系</span>
          <h2>主要品类与规格</h2>
          <p>规格区间取自企业公开披露的产品范围；产能为设计能力，不等于实际产量。</p>
        </div>
        <div class="cat-tb">
          <div class="ct-hd">
            <span>品类</span>
            <span>规格 / 能力</span>
            <span class="hide-sm">主要场景</span>
            <span class="hide-sm">集群产能</span>
          </div>
          <div v-for="p in PRODUCTS" :key="p.n" class="ct-row">
            <span class="nm">{{ p.n }}</span>
            <span class="sp">{{ p.spec }}</span>
            <span class="us hide-sm">{{ p.use }}</span>
            <span class="cp hide-sm">{{ p.cap }}</span>
          </div>
        </div>
      </div>

      <!-- 产品图 -->
      <div class="gal">
        <figure v-for="g in GAL" :key="g.src" class="gl">
          <img :src="g.src" :alt="g.alt" loading="lazy" />
          <figcaption>{{ g.alt }}</figcaption>
        </figure>
      </div>

      <div class="note info" style="margin-top: 20px">
        <QxIcon name="info" />
        <span>
          <b>关于「整车与零部件产值比 1∶1.5」：</b>这是行业结构比，表示零部件产值高于整车产值，
          不是绝对金额。全市汽车制造业产值 2658.5 亿元为 2025 年市统计口径，
          与「经开区汽车及高端装备产业规模超 2000 亿元」统计范围不同，不可直接比较。
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B, SCENES } from '@/data/industry'

const BASE = import.meta.env.BASE_URL

/* 场景卡：在 SCENES 基础上补一份具体产品清单，让每个场景落到实物上 */
const DETAIL = {
  传统动力总成: ['发动机缸体缸盖', '自动变速器', '传动轴', '排气系统'],
  新能源三电: ['动力电池盒', '电驱总成', '电子水泵', '热管理模块'],
  车身与底盘: ['白车身结构件', '四门两盖', '副车架', '控制臂'],
  智能网联: ['线控底盘', '传感器', '智能座舱', '车路协同'],
  整车配套: ['同步开发', 'PPAP 提交', 'JIT 准时供货', '本地化采购'],
  出口与再制造: ['整车出口', '零部件出口', '退役车辆再制造', '海外仓']
}
const SCENESX = SCENES.map(s => ({ ...s, items: DETAIL[s.name] || [] }))

/* 产品谱系 */
const PRODUCTS = [
  { n: '白车身结构件', spec: '1500MPa 热成型硼钢', use: '车身与底盘', cap: '经开区 / 宁河 / 武清' },
  { n: '座椅骨架总成', spec: '点焊总成 · 46 焊点/套', use: '车身与底盘', cap: '宁河 / 武清' },
  { n: '副车架总成', spec: 'SAPH440 2.5mm', use: '车身与底盘', cap: '经开区 / 北辰' },
  { n: '电驱减速器壳体', spec: 'ADC12 · H7 · 同轴度 φ0.03mm', use: '新能源三电', cap: '经开区 / 北辰' },
  { n: '动力电池液冷板', spec: '3003 铝合金 · 保压 0.3MPa', use: '新能源三电', cap: '西青 / 经开区' },
  { n: '自动变速器', spec: '6AT / 8AT', use: '传统动力总成', cap: '经开区' },
  { n: '高压线束总成', spec: '35mm² · 1000V DC', use: '新能源三电', cap: '津南 / 西青' },
  { n: '门护板本体', spec: 'PP+EPDM-T20 · 2.5mm', use: '内外饰', cap: '武清 / 经开区' }
]

const GAL = [
  { src: BASE + 'img/line-1.jpg', alt: '汽车零部件自动化生产线' },
  { src: BASE + 'img/line-2.jpg', alt: '精密机加工车间' },
  { src: BASE + 'img/line-3.jpg', alt: '零部件装配车间' },
  { src: BASE + 'img/part-1.jpg', alt: '动力总成装配' },
  { src: BASE + 'img/part-3.jpg', alt: '数控加工单元' },
  { src: BASE + 'img/part-6.jpg', alt: '冲压焊装车间' }
]
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

.scg {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.scb { background: var(--surface); padding: 17px 18px 15px; }
.scb-hd { display: flex; align-items: flex-start; gap: 10px; }
.scb-hd .ic {
  width: 30px; height: 30px;
  display: grid; place-items: center;
  border: 1px solid var(--primary-200);
  background: var(--primary-050);
  color: var(--primary);
  flex-shrink: 0;
}
.scb-hd .ic .qx-icon { width: 16px; height: 16px; }
.scb-hd strong { display: block; font-size: 14.5px; font-weight: 800; letter-spacing: -.3px; color: var(--ink-900); }
.scb-hd small { display: block; margin-top: 3px; font-size: 11px; line-height: 1.55; color: var(--ink-400); }
.scb ul { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
.scb li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ink-600);
}
.scb li .qx-icon { width: 10px; height: 10px; color: var(--accent-ink); flex-shrink: 0; }

/* 品类表 */
.cat { margin-top: 34px; }
.cat-hd .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent-ink);
  margin-bottom: 8px;
  font-weight: 600;
}
.cat-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.cat-hd h2 { font-size: 22px; letter-spacing: -.7px; }
.cat-hd p { margin-top: 7px; font-size: 12.5px; line-height: 1.7; color: var(--ink-500); }

.cat-tb { margin-top: 16px; border: 1px solid var(--line-2); background: var(--surface); }
.ct-hd, .ct-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 16px;
  align-items: center;
  padding: 0 18px;
}
.ct-hd {
  height: 34px;
  background: var(--bg-2);
  border-bottom: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .8px;
  text-transform: uppercase;
  color: var(--ink-400);
}
.ct-row { padding-top: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.ct-row:last-child { border-bottom: 0; }
.ct-row:hover { background: var(--bg-2); }
.ct-row .nm { font-size: 13.5px; font-weight: 700; color: var(--ink-900); }
.ct-row .sp { font-family: var(--mono); font-size: 11.5px; color: var(--primary); }
.ct-row .us { font-size: 11.5px; color: var(--ink-500); }
.ct-row .cp { font-size: 11.5px; color: var(--ink-400); }

/* 图 */
.gal {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.gl { margin: 0; border: 1px solid var(--line-2); background: var(--surface); overflow: hidden; }
.gl img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.gl figcaption {
  padding: 8px 11px;
  font-size: 11px;
  color: var(--ink-500);
  border-top: 1px solid var(--line);
}

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .scg { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ct-hd, .ct-row { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 12px; padding: 0 14px; }
  .hide-sm { display: none; }
  .gal { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cat-hd h2 { font-size: 19px; }
}
@media (max-width: 680px) {
  .scg { grid-template-columns: minmax(0, 1fr); }
  .gal { grid-template-columns: minmax(0, 1fr); }
}
</style>
