<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>产业链</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>产业链</h1>
            <p>
              汽车零部件按总成配套，任一关键件断供都会影响整车厂的排产节拍。
              60 公里最优供货半径内，零部件企业可在当日送样、次日批量交付。
            </p>
          </div>
          <div class="pg-actions">
            <router-link to="/firms" class="btn btn-outline btn-sm">
              <QxIcon name="search" />按环节找企业
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 总览：横向四段 + 配比 -->
      <div class="ov">
        <div class="ov-bar">
          <div
            v-for="(c, i) in CHAIN"
            :key="c.id"
            class="ov-seg"
            :class="{ hi: c.highlight }"
            :style="{ flex: SEG[i] }"
            @click="jump(c.id)"
          >
            <span class="no">{{ c.no }}</span>
            <strong>{{ c.name }}</strong>
            <span class="fg">{{ c.firms }} {{ c.id === 'system' ? '个平台' : '家' }}</span>
          </div>
        </div>
        <div class="ov-note">
          <QxIcon name="info" />
          <span>
            条宽按各层主体数量示意，<b>非产值占比</b>。检测与出海层以平台与服务机构为主，
            与生产企业的口径不同，因此单列而不参与比例缩放。
          </span>
        </div>
      </div>

      <!-- 分层详解 -->
      <section
        v-for="c in CHAIN"
        :id="c.id"
        :key="c.id"
        class="layer"
        :class="{ hi: c.highlight }"
      >
        <div class="ly-hd">
          <div class="ly-t">
            <span class="no">{{ c.no }}</span>
            <h2>{{ c.name }}</h2>
            <span class="en">{{ c.en }}</span>
          </div>
          <div class="ly-fg">
            <b>{{ c.firms }}</b>
            <i>{{ c.id === 'system' ? '个平台' : '家企业' }}</i>
          </div>
        </div>

        <p class="ly-d">{{ c.desc }}</p>

        <div class="ly-items">
          <span v-for="it in c.items" :key="it">{{ it }}</span>
        </div>

        <div class="ly-key">
          <span class="kl">关键位</span>
          <strong>{{ c.key }}</strong>
        </div>

        <div v-if="c.id === 'body'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">工艺</span>
            <strong>冲压 / 焊接 / 涂装 / 装配</strong>
            <p>白车身结构件与四门两盖是本地化采购比例最高的一段，四大工艺齐备。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">新增工艺</span>
            <strong>热成型高强钢与一体化压铸</strong>
            <p>1500MPa 硼钢热成型件、一体化压铸后地板是近年导入的工艺路线。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">半径</span>
            <strong>60 公里最优供货半径</strong>
            <p>覆盖武清、宁河、宝坻、西青、津南、东丽、北辰主要配套区。</p>
          </div>
        </div>

        <div v-if="c.id === 'powertrain'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">传统动力</span>
            <strong>发动机与自动变速器</strong>
            <p>一汽丰田发动机厂在津设厂，自动变速器与传动轴本地配套。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">新能源</span>
            <strong>电驱减速器与电池盒</strong>
            <p>新能源三合一电驱、减速器壳体、电池箱体结构件是增量最快的品类。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">产值结构</span>
            <strong>整车与零部件产值比 1∶1.5</strong>
            <p>零部件产值高于整车，动力总成与电驱是占比最高的一段。</p>
          </div>
        </div>

        <div v-if="c.id === 'electric'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">测试场景</span>
            <strong>西青国家级车联网先导区</strong>
            <p>开放测试道路 7274 公里、覆盖 14 个区域，提供智能网联验证场景。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">重点企业</span>
            <strong>经纬恒润北方基地</strong>
            <p>在西青设立研发中心与北方生产基地，智能网联与汽车电子方向。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">配套品类</span>
            <strong>车规级芯片与线控底盘</strong>
            <p>传感器、智能座舱、车路协同系统与高压线束同步布局。</p>
          </div>
        </div>

        <div v-if="c.id === 'system'" class="ly-extra">
          <div class="ex-card">
            <span class="ex-lb">检测</span>
            <strong>中汽中心国家级检测平台</strong>
            <p>整车试验、零部件认证与车规级验证可直接出报告。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">展会</span>
            <strong>国民汽车供应链展览会</strong>
            <p>350 余家企业、2700 余种品牌参展，3 万余名专业观众、200 余支采购团。</p>
          </div>
          <div class="ex-card">
            <span class="ex-lb">协同</span>
            <strong>京津冀三地 8400 亿元</strong>
            <p>18 家整车企业、1700 余家配套企业，三地协同配套。</p>
          </div>
        </div>
      </section>

      <!-- 60 公里配套圈 -->
      <div class="circle">
        <div class="cc-l">
          <span class="sec-no">半径优势</span>
          <h2>60 公里最优供货半径</h2>
          <p>
            一台整车需要的零部件里，大到车身结构件、动力总成、电驱壳体，
            小到紧固件、线束、密封条，60 公里半径内都能找到配套企业。
          </p>
          <p>
            这个半径覆盖天津经开区整车基地与武清、宁河、宝坻、西青、津南、东丽、北辰
            主要配套区。半径之内可以按 JIT 节拍多批次直送线边，整车厂不必设安全库存。
          </p>
        </div>
        <div class="cc-r">
          <div class="ring">
            <div class="ring-in">
              <div class="ri-c">
                <b>{{ B.firmsAbove }}</b>
                <span>余家规上企业</span>
                <em>本地配套</em>
              </div>
            </div>
            <span class="rl rl-1">热成型</span>
            <span class="rl rl-2">减速器壳体</span>
            <span class="rl rl-3">线束</span>
            <span class="rl rl-4">注塑件</span>
            <span class="rl rl-5">液冷板</span>
            <span class="rl rl-6">紧固件</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import QxIcon from '@/components/QxIcon.vue'
import { CHAIN, B } from '@/data/industry'

const SEG = [1.45, 1.1, 0.9, 0.95]
const route = useRoute()

function jump (id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  if (route.hash) {
    setTimeout(() => {
      document.querySelector(route.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }
})
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

/* 总览 */
.ov { margin-bottom: 30px; }
.ov-bar {
  display: flex;
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.ov-seg {
  background: var(--surface);
  padding: 14px 16px 13px;
  cursor: pointer;
  min-width: 0;
  transition: background .15s;
}
.ov-seg:hover { background: var(--bg-2); }
.ov-seg .no {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
  letter-spacing: .6px;
}
.ov-seg strong {
  display: block;
  margin-top: 5px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -.4px;
  color: var(--ink-900);
}
.ov-seg .fg {
  display: block;
  margin-top: 5px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-400);
}
.ov-seg.hi { background: var(--primary); }
/* 压在 primary #0F5F73 上的两行小字。
   原来 .52 / .62：primary 上分别只有 3.17 和 3.84 —— 都读不清。
   这个色块是全页唯一的强调格（表示「这一层是本地最强的环节」），
   它里面的字更需要看清，不能比周围更糊。
   提到 .72（4.60）/ .75（4.85）：一个刚好过线，一个留余量。 */
.ov-seg.hi .no { color: rgba(255, 255, 255, .72); }
.ov-seg.hi strong { color: #fff; }
.ov-seg.hi .fg { color: rgba(255, 255, 255, .78); }
.ov-seg.hi:hover { background: var(--primary-2); }

.ov-note {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  font-size: 11.5px;
  line-height: 1.7;
  color: var(--ink-400);
}
.ov-note .qx-icon { width: 13px; height: 13px; flex-shrink: 0; margin-top: 2px; }
.ov-note b { color: var(--ink-700); }

/* 分层 */
.layer {
  background: var(--surface);
  border: 1px solid var(--line-2);
  padding: 20px 22px 18px;
  margin-bottom: 14px;
  scroll-margin-top: 74px;
}
.layer.hi { border-color: var(--primary-200); border-left: 3px solid var(--primary); }

.ly-hd {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}
.ly-t { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.ly-t .no {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--accent-ink);
  font-weight: 700;
}
.ly-t h2 { font-size: 21px; letter-spacing: -.7px; }
.ly-t .en {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .9px;
  text-transform: uppercase;
  color: var(--ink-400);
}
.ly-fg { text-align: right; flex-shrink: 0; }
.ly-fg b {
  font-family: var(--mono);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -1px;
  color: var(--primary);
  line-height: 1;
}
.ly-fg i {
  display: block;
  margin-top: 3px;
  font-style: normal;
  font-size: 10.5px;
  color: var(--ink-400);
}

.ly-d {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.86;
  color: var(--ink-600);
  max-width: 780px;
}

.ly-items {
  margin-top: 13px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ly-items span {
  padding: 3px 9px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  font-size: 11.5px;
  color: var(--ink-600);
}

.ly-key {
  margin-top: 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.ly-key .kl {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .6px;
  padding: 2px 7px;
  background: var(--accent);
  color: #0d1730;
  font-weight: 700;
}
.ly-key strong { font-size: 12.5px; font-weight: 700; color: var(--ink-800); }

.ly-extra {
  margin-top: 16px;
  padding-top: 15px;
  border-top: 1px dashed var(--line-2);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.ex-card { border-left: 2px solid var(--accent); padding-left: 11px; }
.ex-lb {
  display: block;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .7px;
  color: var(--accent-ink);
  margin-bottom: 5px;
}
.ex-card strong { display: block; font-size: 12.5px; font-weight: 700; color: var(--ink-900); line-height: 1.45; }
.ex-card p { margin-top: 5px; font-size: 11.5px; line-height: 1.7; color: var(--ink-500); }

/* 60 公里最优供货半径 */
.circle {
  margin-top: 30px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 34px;
  align-items: center;
  padding: 26px 28px;
  background: var(--deep);
  color: rgba(255, 255, 255, .6);
}
.cc-l .sec-no {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 1.4px;
  color: var(--accent);
  margin-bottom: 8px;
  font-weight: 600;
}
.cc-l .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.cc-l h2 { font-size: 22px; letter-spacing: -.8px; color: #fff; }
.cc-l p {
  margin-top: 10px;
  font-size: 12.5px;
  line-height: 1.85;
  color: rgba(255, 255, 255, .52);
  max-width: 520px;
}

.ring {
  position: relative;
  width: 240px;
  height: 240px;
  margin: 0 auto;
  border-radius: 50%;
  border: 1px dashed rgba(46, 111, 214, .35);
  display: grid;
  place-items: center;
}
.ring::before {
  content: '';
  position: absolute;
  inset: 26px;
  border-radius: 50%;
  border: 1px solid rgba(46, 111, 214, .18);
}
.ring-in {
  width: 118px; height: 118px;
  border-radius: 50%;
  background: rgba(46, 111, 214, .14);
  border: 1px solid rgba(46, 111, 214, .45);
  display: grid;
  place-items: center;
  text-align: center;
}
.ri-c b {
  display: block;
  font-family: var(--mono);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -1.5px;
  color: var(--accent);
  line-height: 1;
}
.ri-c span { display: block; font-size: 11px; color: rgba(255, 255, 255, .7); margin-top: 4px; }
.ri-c em {
  display: block;
  font-style: normal;
  font-size: 9.5px;
  letter-spacing: .7px;
  color: rgba(255, 255, 255, .5);
  margin-top: 2px;
}
.rl {
  position: absolute;
  font-size: 10.5px;
  color: rgba(255, 255, 255, .62);
  padding: 2px 7px;
  background: rgba(255, 255, 255, .07);
  border: 1px solid rgba(255, 255, 255, .12);
  white-space: nowrap;
}
.rl-1 { top: 4px; left: 50%; transform: translateX(-50%); }
.rl-2 { top: 50px; right: -10px; }
.rl-3 { bottom: 50px; right: -6px; }
.rl-4 { bottom: 4px; left: 50%; transform: translateX(-50%); }
.rl-5 { bottom: 50px; left: -4px; }
.rl-6 { top: 50px; left: -10px; }

@media (max-width: 980px) {
  .py { padding: 18px 0 44px; }
  .ov-seg { flex: 1 1 46% !important; }
  .layer { padding: 16px 16px 15px; }
  .ly-t h2 { font-size: 18px; }
  .ly-fg b { font-size: 20px; }
  .ly-d { font-size: 12.5px; line-height: 1.8; }
  .ly-extra { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .circle { grid-template-columns: minmax(0, 1fr); gap: 22px; padding: 20px; }
  .cc-l h2 { font-size: 19px; }
  .ring { width: 210px; height: 210px; }
}
@media (max-width: 680px) {
  .ov-seg { flex: 1 1 100% !important; }
  .ring { width: 186px; height: 186px; }
  .ring-in { width: 96px; height: 96px; }
  .ri-c b { font-size: 26px; }
}
</style>
