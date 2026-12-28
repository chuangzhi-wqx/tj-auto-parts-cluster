<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产业史</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业发展历程</h1>
            <p>
              天津汽车工业起于市属汽车工业公司，经夏利、一汽丰田、一汽-大众、长城汽车，
              形成合资与自主并行的整车格局。以下按时间顺序列出影响产业走向的关键事件。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 三个阶段摘要 -->
      <div class="phases">
        <div v-for="p in PHASES" :key="p.t" class="ph" :class="p.tone">
          <span class="yr">{{ p.yr }}</span>
          <strong>{{ p.t }}</strong>
          <p>{{ p.d }}</p>
        </div>
      </div>

      <!-- 纵向时间线 -->
      <div class="tl">
        <div class="tl-line" />
        <div
          v-for="(h, i) in HISTORY"
          :key="h.y + i"
          class="tl-it"
          :class="h.tone"
        >
          <div class="tl-y">
            <span>{{ h.y }}</span>
          </div>
          <div class="tl-b">
            <h3>{{ h.t }}</h3>
            <p>{{ h.d }}</p>
          </div>
        </div>
      </div>

      <!-- 读法 -->
      <div class="read-note">
        <div class="rn-hd">
          <span class="sec-no">阶段特征</span>
          <h2>三个阶段的产业含义</h2>
        </div>
        <div class="g3">
          <div class="pnl">
            <div class="pnl-hd"><h3>整车产品带动第一批配套</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                1986 年夏利下线，天津有了第一个整车产品与第一批零部件订单。
                零部件企业围绕整车厂的采购目录逐步建立，这一阶段的特点是品类少、规模小，
                集中在冲压与简单机加工。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>合资体系重塑质量标准</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                2002 年一汽丰田落户，合资体系把零部件企业的质量体系按 IATF 16949 重做了一遍。
                此后的配套不再只是「能做出件」，还要「能提交 PPAP、能按节拍供货」。
                这一阶段决定了天津零部件企业的整体资质水平。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>自主品牌与新能源并行</h3></div>
            <div class="pnl-bd">
              <p class="rnp">
                2009 年长城汽车天津基地落地，2016 年一汽-大众天津分公司投产，
                天津形成三大整车基地同城布局。2021 年后新能源整车产能与全动力平台相继落地，
                零部件体系开始向电驱、电池盒、热管理等新品类扩展。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { HISTORY } from '@/data/industry'

const PHASES = [
  { yr: '1984—2001', t: '整车起步与配套初建', tone: 'up', d: '夏利下线与上市，形成第一个整车产品与第一批零部件订单。' },
  { yr: '2002—2015', t: '合资体系重塑标准', tone: 'down', d: '一汽丰田、长城汽车、一汽-大众相继落地，零部件企业按 IATF 16949 重做体系。' },
  { yr: '2016—2025', t: '新能源与多点协同', tone: 'turn', d: '新能源产能布局，武清承接北京外溢，全市产值达 2658.5 亿元。' }
]
</script>

<style lang="scss" scoped>
.py { padding: 26px 0 54px; }

/* 三阶段 */
.phases {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
  margin-bottom: 34px;
}
.ph { background: var(--surface); padding: 16px 18px 15px; border-top: 2px solid var(--line-3); }
.ph.up { border-top-color: var(--ok); }
.ph.down { border-top-color: var(--warn); }
.ph.turn { border-top-color: var(--accent); }
.ph .yr {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .4px;
  color: var(--ink-400);
}
.ph strong {
  display: block;
  margin-top: 7px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.3px;
  color: var(--ink-900);
}
.ph p { margin-top: 7px; font-size: 11.5px; line-height: 1.7; color: var(--ink-500); }

/* 时间线 */
.tl { position: relative; padding-left: 92px; }
.tl-line {
  position: absolute;
  left: 66px; top: 6px; bottom: 20px;
  width: 1px;
  background: var(--line-2);
}
.tl-it { position: relative; padding-bottom: 22px; }
.tl-it:last-child { padding-bottom: 0; }
.tl-y {
  position: absolute;
  left: -92px;
  top: 1px;
  width: 66px;
  text-align: right;
  padding-right: 20px;
}
.tl-y span {
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--ink-400);
  letter-spacing: -.2px;
}
/* 节点方点 */
.tl-it::before {
  content: '';
  position: absolute;
  left: -30px; top: 6px;
  width: 7px; height: 7px;
  background: var(--line-3);
  z-index: 1;
}
.tl-it.peak::before { background: var(--primary); box-shadow: 0 0 0 3px var(--primary-050); }
.tl-it.turn::before { background: var(--accent); box-shadow: 0 0 0 3px var(--accent-050); }
.tl-it.down::before { background: var(--warn); }
.tl-it.now::before { background: var(--ok); box-shadow: 0 0 0 3px var(--ok-050); }

.tl-b {
  background: var(--surface);
  border: 1px solid var(--line-2);
  padding: 15px 18px 14px;
  border-left: 2px solid var(--line-2);
}
.tl-it.peak .tl-b { border-left-color: var(--primary); }
.tl-it.turn .tl-b { border-left-color: var(--accent); background: linear-gradient(90deg, var(--accent-050), var(--surface) 40%); }
.tl-it.down .tl-b { border-left-color: var(--warn); }
.tl-it.now .tl-b { border-left-color: var(--ok); }
.tl-b h3 { font-size: 16px; letter-spacing: -.4px; }
.tl-b p { margin-top: 7px; font-size: 12.5px; line-height: 1.82; color: var(--ink-500); }

/* 读法 */
.read-note { margin-top: 38px; }
.rn-hd .sec-no {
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
.rn-hd h2 { font-size: 23px; letter-spacing: -.7px; margin-bottom: 18px; }
.rnp { font-size: 12.5px; line-height: 1.85; color: var(--ink-500); }

@media (max-width: 980px) {
  .py { padding: 18px 0 44px; }
  .phases { grid-template-columns: minmax(0, 1fr); margin-bottom: 26px; }
  .tl { padding-left: 74px; }
  .tl-line { left: 52px; }
  .tl-y { left: -74px; width: 52px; padding-right: 16px; }
  .tl-it::before { left: -25px; }
  .tl-b { padding: 12px 15px 12px; }
  .tl-b h3 { font-size: 14.5px; }
  .tl-b p { font-size: 12px; line-height: 1.78; }
  .rn-hd h2 { font-size: 20px; }
}
@media (max-width: 680px) {
  .tl { padding-left: 0; }
  .tl-line { display: none; }
  .tl-y { position: static; width: auto; text-align: left; padding: 0 0 6px; }
  .tl-it::before { display: none; }
  .tl-it .tl-y span {
    display: inline-block;
    padding: 2px 7px;
    background: var(--primary);
    color: #fff;
    font-size: 11px;
  }
}
</style>
