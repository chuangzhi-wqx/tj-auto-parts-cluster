<template>
  <div class="home">
    <!-- ========== 1. 首屏：深靛蓝底 + 左文右四图拼贴 + 底部五张白色指标卡 ========== -->
    <section class="hero">
      <div class="wrap hero-in">
        <div class="hero-l">
          <div class="hero-kicker">TIANJIN AUTO PARTS · 京津冀汽车产业支点</div>
          <h1>
            天津汽车零部件<br />产业集群
            <span>整车带动配套 · 60 公里供货半径内可当日送样</span>
          </h1>
          <p class="hero-desc">
            <b>2025 年全市汽车制造业产值 2658.5 亿元、产量 79.02 万辆</b>，
            汽车企业超 1200 家、规上零部件企业 450 余家。
            以一汽丰田、一汽-大众、长城汽车三大整车基地为采购核心，
            武清、宁河、宝坻、西青、津南、东丽、北辰多点承接配套。
          </p>

          <!-- 首屏检索：搜的是「谁能做这个件」，占位符写具体零部件与工序 -->
          <form class="hero-search" @submit.prevent="doSearch">
            <QxIcon name="search" class="hs-ic" />
            <input
              v-model="kw"
              class="hs-in"
              type="search"
              placeholder="搜零部件、工艺、企业，如「热成型」「减速器壳体」「线束」"
              aria-label="搜索配套能力"
            />
            <button type="submit" class="hs-btn">检索</button>
          </form>
          <div class="hero-hot">
            <span>常用：</span>
            <button v-for="k in HOT_KW" :key="k" type="button" class="hs-tag" @click="quickSearch(k)">{{ k }}</button>
          </div>

          <div class="hero-acts">
            <router-link to="/chain" class="btn btn-accent">看产业链</router-link>
            <router-link to="/trade" class="btn btn-ghost">进入供需大厅</router-link>
          </div>
        </div>

        <div class="hero-r">
          <figure class="hp hp-a">
            <img :src="BASE + 'img/line-1.jpg'" alt="汽车零部件自动化生产线" />
            <figcaption>自动化产线</figcaption>
          </figure>
          <figure class="hp hp-b">
            <img :src="BASE + 'img/line-2.jpg'" alt="精密机加工车间" />
            <figcaption>精密机加工</figcaption>
          </figure>
          <figure class="hp hp-c">
            <img :src="BASE + 'img/part-1.jpg'" alt="汽车发动机与变速箱装配" />
            <figcaption>动力总成装配</figcaption>
          </figure>
        </div>
      </div>

      <div class="hero-strip">
        <div class="wrap strip-in">
          <div class="strip-it hot">
            <div class="v">{{ B.output }}<i>亿元</i></div>
            <div class="k">汽车制造业产值 · 2025</div>
          </div>
          <div class="strip-it">
            <div class="v">{{ B.vehicles }}<i>万辆</i></div>
            <div class="k">汽车产量 · 2025</div>
          </div>
          <div class="strip-it">
            <div class="v">{{ B.firmsTotal }}<i>余家</i></div>
            <div class="k">汽车企业 · 规上零部件 {{ B.firmsAbove }} 余家</div>
          </div>
          <div class="strip-it hot">
            <div class="v">{{ B.ratio }}<i></i></div>
            <div class="k">整车与零部件产值比</div>
          </div>
          <div class="strip-it">
            <div class="v">{{ B.jjjTotal }}<i>亿元</i></div>
            <div class="k">京津冀汽车产业产值</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 2. 关键读数 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">01 / 集群概览</span>
            <h2>京津冀汽车产业的主要承载区<small>Overview</small></h2>
          </div>
          <div class="rt">
            <router-link to="/about#scope" class="sec-more">数据口径 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="facts-row">
          <div class="facts-lead">
            <h3>整车在经开区，配套向外围扩散</h3>
            <p>
              天津经开区集聚一汽丰田、一汽-大众、长城汽车三大整车基地，
              2025 年整车产量 67.9 万辆、占全市 86%。武清、宁河、宝坻、西青、津南、
              东丽、北辰承接配套，60 公里最优供货半径覆盖全市主要零部件企业。
            </p>
          </div>
          <div class="facts-g">
            <div v-for="r in READS" :key="r.k" class="fact">
              <div class="v">{{ r.v }}<i>{{ r.u }}</i></div>
              <div class="k">{{ r.k }}</div>
              <div class="n">{{ r.note }}</div>
            </div>
          </div>
        </div>

        <div class="honors">
          <span v-for="h in HONORS" :key="h" class="honor">
            <QxIcon name="check" />{{ h }}
          </span>
        </div>
      </div>
    </section>

    <!-- ========== 3. 产业史横带 ========== -->
    <section class="sec deep">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">02 / 产业史</span>
            <h2>产业发展历程<small>1984 — 2025</small></h2>
            <p class="ds">
              天津汽车产业从市属汽车工业公司起步，经夏利、一汽丰田、一汽-大众、长城汽车，
              形成合资与自主并行的整车格局，零部件体系随整车厂的采购标准逐步建立。
            </p>
          </div>
          <div class="rt">
            <router-link to="/history" class="sec-more">完整产业史 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="hist">
          <div
            v-for="h in HIST_BAND"
            :key="h.y"
            class="hist-it"
            :class="{ hi: h.hi }"
          >
            <div class="y">{{ h.y }}</div>
            <div class="t">{{ h.t }}</div>
            <div class="d">{{ h.d }}</div>
          </div>
        </div>

        <div class="hist-note">
          <b>三次整车布局决定了配套体系的形状。</b>
          1986 年夏利下线，天津有了第一个整车产品与第一批零部件订单；
          2002 年一汽丰田落户，合资体系的质量标准把零部件企业按 IATF 16949 重做了一遍；
          2009 年长城汽车天津基地落地，自主品牌与合资体系并行的格局才定型。
        </div>
      </div>
    </section>

    <!-- ========== 4. 产业链 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">03 / 产业链</span>
            <h2>产业链<small>Value Chain</small></h2>
            <p class="ds">
              产业链分车身与结构件、动力总成与电驱、汽车电子与智能网联、
              检测研发与出海四层。车身与结构件是本地企业数量最多、配套半径最短的一层。
            </p>
          </div>
          <div class="rt">
            <router-link to="/chain" class="sec-more">链条详解 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="chain-tb">
          <router-link
            v-for="c in CHAIN"
            :key="c.id"
            :to="`/chain#${c.id}`"
            class="ch-row"
            :class="{ hi: c.highlight }"
          >
            <span class="no">{{ c.no }}</span>
            <span class="nm">
              <strong>{{ c.name }}</strong>
              <small>{{ c.en }}</small>
            </span>
            <span class="ds">{{ c.desc }}</span>
            <span class="fg">
              {{ c.firms }}<i>{{ c.id === 'system' ? '个平台' : '家' }}</i>
            </span>
            <span class="arr"><QxIcon name="chev" /></span>
          </router-link>
        </div>

        <div class="note info" style="margin-top: 14px">
          <QxIcon name="info" />
          <span>
            <b>车身与结构件列为第一层的原因：</b>车身件是整车厂本地化采购比例最高的一段，
            冲压、焊接、涂装、装配四大工艺齐备，热成型高强钢与一体化压铸是近年新增的工艺路线。
            这一层的企业数量最多，也是 60 公里供货半径最直接的体现。
          </span>
        </div>
      </div>
    </section>

    <!-- ========== 5. 供需大厅 ========== -->
    <section class="sec hv">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">04 / 供需大厅</span>
            <h2>配套供需<small>Supply &amp; Demand</small></h2>
            <p class="ds">
              零部件配套需求须列出图纸号、材质、公差、认证、年用量与配套半径六项。
              任一项缺失，配套厂无法报价。
            </p>
          </div>
          <div class="rt">
            <router-link to="/trade" class="sec-more">进入供需大厅 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="hv-in">
          <!-- 左：同心半径圈 -->
          <div class="hv-ring">
            <div class="hv-rg-hd">
              <span>挂单分布 · 按配套半径</span>
              <b>{{ TOTAL }} 条</b>
            </div>
            <svg class="hv-svg" viewBox="0 0 300 300" role="img" aria-label="挂单按配套半径分布">
              <circle cx="150" cy="150" r="132" class="rg-3" />
              <circle cx="150" cy="150" r="92" class="rg-2" />
              <circle cx="150" cy="150" r="52" class="rg-1" />
              <circle cx="150" cy="150" r="2.5" class="rg-dot" />
              <line x1="150" y1="150" x2="150" y2="98" class="rg-ln" />
              <line x1="150" y1="150" x2="238" y2="150" class="rg-ln" />
              <line x1="150" y1="150" x2="66" y2="66" class="rg-ln" />
              <text x="150" y="86" class="rg-t">30</text>
              <text x="150" y="74" class="rg-ts">公里内 · {{ CNT.near }}</text>
              <text x="252" y="147" class="rg-t">60</text>
              <text x="240" y="161" class="rg-ts">公里内 · {{ CNT.mid }}</text>
              <text x="26" y="54" class="rg-t">京津冀</text>
              <text x="26" y="68" class="rg-ts">{{ CNT.in }} 条</text>
            </svg>
            <div class="hv-rg-ft">
              <QxIcon name="route" />
              <span>
                <b>半径决定的不只是物流，更是库存与节拍。</b>
                30 公里内可按 JIT 多批次直送线边，整车厂不必设安全库存。
              </span>
            </div>
          </div>

          <!-- 右：规格行 -->
          <div class="hv-list">
            <div class="hv-l-hd">
              <span>图纸号</span>
              <span>需求 / 供应</span>
              <span>材质 · 公差</span>
              <span>半径</span>
              <span>用量</span>
            </div>
            <router-link v-for="d in HOT" :key="d.id" :to="`/trade/${d.id}`" class="hv-row">
              <span class="hv-draw mono">{{ d.draw }}</span>
              <span class="hv-main">
                <em>{{ d.cat }}<i v-if="d.tags[0]">{{ d.tags[0].t }}</i></em>
                <b>{{ d.title }}</b>
                <u>{{ d.org }} · {{ d.pub }}</u>
              </span>
              <span class="hv-spec">
                <b>{{ d.material }}</b>
                <em class="mono">{{ d.tol }}</em>
              </span>
              <span class="hv-rad" :class="{ near: d.radius === '60 公里内' || d.radius === '30 公里内' }">{{ d.radius }}</span>
              <span class="hv-qty mono">{{ d.qty }}</span>
            </router-link>

            <div class="hv-ft">
              <QxIcon name="info" />
              <span>
                目标价为整车厂或一级供应商期望价，不是成交价；平台不代报价、不收居间费。
                <router-link to="/trade">看全部 {{ TOTAL }} 条 →</router-link>
              </span>
              <router-link to="/trade/publish" class="hv-pub">发布需求 <QxIcon name="arrow" /></router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 6. 重点企业 ========== -->
    <section class="sec bg2">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">05 / 重点企业</span>
            <h2>重点企业<small>Key Enterprises</small></h2>
          </div>
          <div class="rt">
            <router-link to="/firms" class="sec-more">企业名录 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="firm-grid">
          <router-link
            v-for="f in FIRMS"
            :key="f.id"
            :to="`/firms/${f.id}`"
            class="fm"
          >
            <div class="fm-hd">
              <span class="fm-layer" :class="f.layer">{{ f.layerName }}</span>
              <span class="fm-origin">{{ f.origin }}</span>
            </div>
            <h4>{{ f.short }}</h4>
            <p>{{ f.brief }}</p>
            <div class="fm-ft">
              <span>{{ f.founded }}</span>
              <span class="go">档案 <QxIcon name="chev" /></span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 7. 产品与场景 ========== -->
    <section class="sec deep">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">06 / 产品与场景</span>
            <h2>产品应用<small>Applications</small></h2>
            <p class="ds">
              从传统动力总成到新能源三电，从车身结构件到智能网联，
              天津的零部件产品覆盖整车制造的各个环节。
            </p>
          </div>
          <div class="rt">
            <router-link to="/markets" class="sec-more">产品谱系 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="scenes">
          <router-link v-for="s in SCENES" :key="s.name" to="/markets" class="sc">
            <div class="sc-hd">
              <span class="ic"><QxIcon :name="s.icon" /></span>
              <strong>{{ s.name }}</strong>
            </div>
            <p>{{ s.desc }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ========== 8. 检测与出海 ========== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-hd">
          <div class="lt">
            <span class="sec-no">07 / 检测与出海</span>
            <h2>检测、通道与出口<small>Testing &amp; Export</small></h2>
            <p class="ds">
              中汽中心等国家级检测与试验平台承担零部件认证与整车试验，
              西青国家级车联网先导区提供智能网联验证场景。
            </p>
          </div>
          <div class="rt">
            <router-link to="/export" class="sec-more">出海通道 <QxIcon name="chev" /></router-link>
          </div>
        </div>

        <div class="g3">
          <div class="pnl">
            <div class="pnl-hd"><h3>国家级检测</h3><span class="sub">中汽中心</span></div>
            <div class="pnl-bd">
              <p style="font-size: 12.5px; line-height: 1.8; color: var(--ink-500)">
                中国汽车技术研究中心（中汽中心）总部位于天津，是国家级汽车整车与零部件检测机构。
                配合中汽工程、中电科十八所、天津大学，构成汽车零部件研发与试验检测的底座。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>车联网先导区</h3><span class="sub">西青国家级</span></div>
            <div class="pnl-bd">
              <p style="font-size: 12.5px; line-height: 1.8; color: var(--ink-500)">
                西青区为国家级车联网先导区，开放测试道路 7274 公里、覆盖 14 个区域，
                为线控底盘、传感器、智能座舱与车路协同企业提供验证场景。
              </p>
            </div>
          </div>
          <div class="pnl">
            <div class="pnl-hd"><h3>供应链展会</h3><span class="sub">国民汽车供应链展</span></div>
            <div class="pnl-bd">
              <p style="font-size: 12.5px; line-height: 1.8; color: var(--ink-500)">
                2025 年国民汽车供应链展览会在津举办，展览面积 2.5 万平方米，
                350 余家企业、2700 余种品牌参展，吸引 3 万余名专业观众、200 余支采购团。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 9. 底部 ========== -->
    <section class="cta">
      <div class="wrap cta-in">
        <div>
          <h3>发布配套供需信息</h3>
          <p>整车厂可发布零部件需求，配套厂可发布供货能力，平台提供信息转发，不代报价、不收居间费。</p>
        </div>
        <div class="acts">
          <router-link to="/trade/publish" class="btn btn-primary">发布需求</router-link>
          <router-link to="/trade" class="btn btn-outline">去供需大厅</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import QxIcon from '@/components/QxIcon.vue'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { B, CHAIN, READS, FIRMS, SCENES, HONORS } from '@/data/industry'
import { TABS, BUY, SELL, PROC, EQP } from '@/data/trade'

const BASE = import.meta.env.BASE_URL
const router = useRouter()

const kw = ref('')
const HOT_KW = ['热成型', '减速器壳体', '线束', '注塑件', '液冷板', '副车架']

function doSearch () {
  const q = kw.value.trim()
  router.push({ path: '/trade', query: q ? { q } : {} })
}
function quickSearch (k) {
  kw.value = k
  router.push({ path: '/trade', query: { q: k } })
}

/* 首页只挂四条：两条整车厂找配套、一条配套接单、一条外协。
   取规格写得最全的几条（带图纸号、材质、公差、认证），不是最新的几条。 */
const HOT = [BUY[0], BUY[1], SELL[0], PROC[0]]

const TOTAL = TABS.reduce((a, b) => a + b.count, 0)

const CNT = computed(() => {
  const all = [...BUY, ...SELL, ...PROC, ...EQP]
  return {
    near: all.filter(d => d.radius === '30 公里内').length,
    mid: all.filter(d => d.radius === '60 公里内').length,
    in: all.filter(d => d.radius === '京津冀').length
  }
})

const HIST_BAND = [
  { y: '1984', t: '天津汽车工业公司', d: '以天津微型汽车厂为主体组建' },
  { y: '1986', t: '夏利下线', d: '引进大发 Charade 技术，TJ7100 投产' },
  { y: '2002', t: '一汽丰田落户', d: '整车基地落在天津经开区，配套体系重建', hi: true },
  { y: '2009', t: '长城汽车天津基地', d: '自主品牌整车基地落地滨海新区' },
  { y: '2016', t: '一汽-大众天津投产', d: '三大整车基地同城布局', hi: true },
  { y: '2025', t: '产值 2658.5 亿元', d: '产量 79.02 万辆，企业超 1200 家' }
]
</script>
