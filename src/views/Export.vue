<template>
  <div class="page">
    <div class="pg-head">
      <div class="wrap">
        <div class="pg-crumb">
          <router-link to="/">集群概览</router-link>
          <QxIcon name="chev" />
          <span>检测与出海</span>
        </div>
        <div class="pg-head-row">
          <div class="lt">
            <h1>检测、通道与出口</h1>
            <p>
              汽车零部件出海依赖三类基础设施：可采信的检测认证机构、可直达海外市场的口岸航线、
              可对接整车厂与境外采购商的展会通道。天津在这三项上均有布局。
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="wrap py">
      <!-- 出口数据 -->
      <div class="exp-top">
        <div class="et-main">
          <span class="lb">2025 年京津冀地区汽车出口总值</span>
          <div class="vv">
            <b>{{ B.exportAmt }}</b>
            <span class="u">亿元</span>
            <span class="ch">同比增长 6 倍</span>
          </div>
          <p class="bs">
            天津港拥有至欧洲、中东、南美等 {{ B.exportRoutes }} 余条外贸滚装航线，
            承担区域内近 {{ B.exportShare }}% 的汽车进出口作业，是京津冀汽车出海的主要通道。
          </p>
        </div>
        <div class="et-side">
          <div class="es">
            <span class="k">滚装汽车出口量</span>
            <b>{{ B.exportUnits }}</b>
            <i>万辆 · 2025 年天津港辖区</i>
          </div>
          <div class="es">
            <span class="k">外贸滚装航线</span>
            <b>{{ B.exportRoutes }}+</b>
            <i>条 · 覆盖欧洲、中东、南美</i>
          </div>
          <div class="es">
            <span class="k">区域作业份额</span>
            <b>{{ B.exportShare }}</b>
            <i>% · 承担京津冀汽车进出口</i>
          </div>
        </div>
      </div>

      <!-- 三条通道 -->
      <div class="channels">
        <div class="chn">
          <div class="chn-no">01</div>
          <h3>检测能力</h3>
          <p>
            中国汽车技术研究中心总部位于天津，是国家级汽车整车与零部件检验检测机构。
            整车试验、零部件认证、新能源三电安全与车规级验证均可在本地完成。
            企业在津即可取得出口所需的试验报告与认证文件，不必将样件外送。
          </p>
          <div class="chn-tags">
            <span>国家级检测机构</span><span>整车与零部件认证</span><span>新能源三电安全</span>
          </div>
        </div>
        <div class="chn">
          <div class="chn-no">02</div>
          <h3>物流通道</h3>
          <p>
            天津港是京津冀及三北地区的海上门户，拥有多个专业化滚装码头。
            2025 年天津港辖区滚装汽车出口量突破 {{ B.exportUnits }} 万辆。
            新能源汽车运输绿色通道将申报审批时限压缩 50% 以上，
            集装箱运输按第 9 类危险货物申报的流程同步优化。
          </p>
          <div class="chn-tags">
            <span>专业化滚装码头</span><span>30 余条外贸航线</span><span>新能源运输绿色通道</span>
          </div>
        </div>
        <div class="chn">
          <div class="chn-no">03</div>
          <h3>展会与订单</h3>
          <p>
            2026 国民汽车供应链展览会在津举办，展览面积 2.5 万平方米，
            350 余家企业、2700 余种品牌参展，吸引 3 万余名专业观众与 200 余支采购团。
            同期举办整车主机厂供需对接会与底盘热管理专项论坛。
          </p>
          <div class="chn-tags">
            <span>2.5 万㎡</span><span>350 余家参展</span><span>200 余支采购团</span>
          </div>
        </div>
      </div>

      <!-- 出海路线 -->
      <div class="route-box">
        <div class="rb-hd">
          <span class="sec-no">出海路线</span>
          <h2>从零部件工厂到海外市场</h2>
        </div>
        <div class="route">
          <div v-for="(r, i) in ROUTE" :key="r.n" class="rt">
            <div class="rt-n">{{ String(i + 1).padStart(2, '0') }}</div>
            <strong>{{ r.n }}</strong>
            <p>{{ r.d }}</p>
          </div>
        </div>
      </div>

      <!-- 市场分布 -->
      <div class="mkts">
        <div class="mk-hd">
          <span class="sec-no">市场结构</span>
          <h2>出口市场</h2>
          <p>以下为公开报道中反复出现的区域方向，非精确份额统计。</p>
        </div>
        <div class="mk-g">
          <div v-for="m in MARKETS" :key="m.n" class="mk">
            <span class="mn">{{ m.n }}</span>
            <span class="md">{{ m.d }}</span>
          </div>
        </div>
      </div>

      <div class="note info" style="margin-top: 22px">
        <QxIcon name="info" />
        <span>
          <b>口径说明：</b>909.7 亿元为 2025 年京津冀地区汽车出口总值（区域口径），
          66 万辆为天津港辖区滚装汽车出口量（口岸口径），两者统计范围不同，不可互推。
          上述数据均为公开报道口径，非平台测算。
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { B } from '@/data/industry'

const ROUTE = [
  { n: '出厂检验', d: '零部件在工厂完成出厂检验，样件可就近送中汽中心做台架与认证试验。' },
  { n: '集港与报关', d: '整车与零部件运抵天津港滚装码头或集装箱码头，按整车 / 散件分别报关。' },
  { n: '滚装装船', d: '滚装船直装直卸，无需起重设备；新能源车型走绿色通道，审批时限压缩 50% 以上。' },
  { n: '远洋出运', d: '30 余条外贸滚装航线通达欧洲、中东、南美、非洲等主要市场。' }
]

const MARKETS = [
  { n: '欧洲', d: '整车与车身结构件、底盘件' },
  { n: '中东', d: '整车与热管理系统' },
  { n: '南美', d: '整车与动力总成件' },
  { n: '非洲', d: '整车与售后维修件' },
  { n: '东南亚', d: '整车与汽车电子件' },
  { n: '中亚', d: '二手车与通用配件' }
]
</script>

<style lang="scss" scoped>
.py { padding: 24px 0 54px; }

.exp-top {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.et-main { background: var(--surface); padding: 20px 24px 18px; }
.et-main .lb { font-family: var(--mono); font-size: 10.5px; letter-spacing: 1.1px; color: var(--ink-400); }
.et-main .vv { display: flex; align-items: baseline; gap: 8px; margin-top: 8px; }
.et-main .vv b {
  font-family: var(--mono);
  font-size: 42px;
  font-weight: 700;
  letter-spacing: -2px;
  line-height: 1;
  color: var(--primary);
}
.et-main .vv .u { font-size: 13px; color: var(--ink-500); }
.et-main .vv .ch {
  font-family: var(--mono);
  font-size: 12px;
  padding: 2px 7px;
  background: var(--accent-050);
  color: var(--accent-ink);
  font-weight: 700;
}
.et-main .bs { margin-top: 11px; font-size: 12px; line-height: 1.75; color: var(--ink-500); max-width: 460px; }

.et-side {
  background: var(--surface);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background-color: var(--line);
}
.es { background: var(--surface); padding: 16px 14px; }
.es .k { display: block; font-size: 10.5px; color: var(--ink-400); line-height: 1.4; }
.es b {
  display: block;
  margin-top: 7px;
  font-family: var(--mono);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -1px;
  color: var(--ink-900);
}
.es i { display: block; margin-top: 3px; font-style: normal; font-size: 9.5px; color: var(--ink-400); }

/* 三条通道 */
.channels {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.chn { background: var(--surface); padding: 19px 20px 17px; }
.chn-no {
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-ink);
  letter-spacing: .5px;
}
.chn h3 { margin-top: 8px; font-size: 16px; letter-spacing: -.4px; }
.chn p { margin-top: 9px; font-size: 12px; line-height: 1.84; color: var(--ink-500); }
.chn-tags { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 5px; }
.chn-tags span {
  font-family: var(--mono);
  font-size: 9.5px;
  padding: 2px 6px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  color: var(--ink-600);
}

/* 路线 */
.route-box { margin-top: 32px; }
.rb-hd .sec-no {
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
.rb-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.rb-hd h2 { font-size: 22px; letter-spacing: -.7px; }

.route {
  margin-top: 15px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.rt {
  background: var(--surface);
  padding: 15px 16px 14px;
  position: relative;
}
.rt-n {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-400);
  letter-spacing: .6px;
}
.rt strong {
  display: block;
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: -.3px;
  color: var(--ink-900);
}
.rt p { margin-top: 7px; font-size: 11.5px; line-height: 1.72; color: var(--ink-500); }

/* 市场 */
.mkts { margin-top: 32px; }
.mk-hd .sec-no {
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
.mk-hd .sec-no::before { content: ''; width: 16px; height: 2px; background: var(--accent); }
.mk-hd h2 { font-size: 22px; letter-spacing: -.7px; }
.mk-hd p { margin-top: 7px; font-size: 12px; color: var(--ink-400); }

.mk-g {
  margin-top: 15px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1px;
  background: var(--line-2);
  border: 1px solid var(--line-2);
}
.mk { background: var(--surface); padding: 13px 12px; }
.mk .mn { display: block; font-size: 13px; font-weight: 800; letter-spacing: -.2px; color: var(--ink-900); }
.mk .md { display: block; margin-top: 4px; font-size: 10.5px; line-height: 1.55; color: var(--ink-400); }

@media (max-width: 980px) {
  .py { padding: 16px 0 44px; }
  .exp-top { grid-template-columns: minmax(0, 1fr); }
  .et-main { padding: 16px 18px 15px; }
  .et-main .vv b { font-size: 34px; }
  .channels { grid-template-columns: minmax(0, 1fr); }
  .chn { padding: 15px 16px 14px; }
  .route { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mk-g { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rb-hd h2, .mk-hd h2 { font-size: 19px; }
}
@media (max-width: 680px) {
  .et-side { grid-template-columns: minmax(0, 1fr); }
  .route { grid-template-columns: minmax(0, 1fr); }
  .mk-g { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
