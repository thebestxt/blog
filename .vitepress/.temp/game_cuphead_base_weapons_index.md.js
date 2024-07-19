import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
const _imports_0 = "/assets/image.ClWiqMTc.png";
const weapons = [
  {
    name: "豆子枪",
    describe: "射速快，伤害低",
    price: 0,
    special: "发射一颗大子弹射击"
  },
  {
    name: "散射枪",
    describe: "向前方发射散射子弹",
    price: 4,
    special: "发射 8 个方向的大型子弹"
  }
];
const planeWeapons = [
  {
    name: "武器 1",
    cuphead: {
      describe: "射出一排直线飞行的子弹，射速很快，子弹密集",
      special: "射出一个大型导弹，会造成贯穿伤害，并且有多次伤害判定"
    },
    chalice: {
      describe: "向前方三个方向发射子弹，射速较慢",
      special: "射出成片的会跟踪敌人的子弹"
    }
  },
  {
    name: "武器 2",
    cuphead: {
      describe: "射出抛物线运动的炸弹",
      special: "射出一个大型的炸弹，炸弹会向下坠落并造成贯穿伤害，有多次伤害判定"
    },
    chalice: {
      describe: "射出多个抛物线运动的小炸弹",
      special: "忘了"
    }
  }
];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "NormalWeaponTable",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "normal-weapon-table-container" }, _attrs))}><table><tr><td>武器名</td><td>价格</td><td>描述</td><td>特殊攻击</td></tr><!--[-->`);
      ssrRenderList(unref(weapons), (v, k) => {
        _push(`<tr><td>${ssrInterpolate(v.name)}</td><td>${ssrInterpolate(v.price)}</td><td>${ssrInterpolate(v.describe)}</td><td>${ssrInterpolate(v.special)}</td></tr>`);
      });
      _push(`<!--]--></table></div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/base/weapons/NormalWeaponTable.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "PlaneWeaponTable",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "normal-weapon-table-container" }, _attrs))}><table><tr><th colspan="2">武器名</th><th>茶杯头使用</th><th>圣杯小姐使用</th></tr><!--[-->`);
      ssrRenderList(unref(planeWeapons), (v, k) => {
        _push(`<!--[--><tr><th rowspan="2">${ssrInterpolate(v.name)}</th><th>普通攻击</th><td>${ssrInterpolate(v.cuphead.describe)}</td><td>${ssrInterpolate(v.chalice.describe)}</td></tr><tr><th>特殊攻击</th><td>${ssrInterpolate(v.cuphead.special)}</td><td>${ssrInterpolate(v.chalice.special)}</td></tr><!--]-->`);
      });
      _push(`<!--]--></table></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/base/weapons/PlaneWeaponTable.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __pageData = JSON.parse('{"title":"武器和子弹","description":"","frontmatter":{},"headers":[],"relativePath":"game/cuphead/base/weapons/index.md","filePath":"game/cuphead/base/weapons/index.md","lastUpdated":1717483344000}');
const __default__ = { name: "game/cuphead/base/weapons/index.md" };
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="武器和子弹" tabindex="-1">武器和子弹 <a class="header-anchor" href="#武器和子弹" aria-label="Permalink to &quot;武器和子弹&quot;">​</a></h1><p>常规关卡和飞机关卡中，角色可使用武器和必杀技不同。常规关卡中玩家可以配置两个武器，飞机关卡只有两种武器。</p><p>都可以使用切换武器键来切换武器。</p><h2 id="常规武器" tabindex="-1">常规武器 <a class="header-anchor" href="#常规武器" aria-label="Permalink to &quot;常规武器&quot;">​</a></h2><p>游戏中共有 9 种武器，其中豆子枪是默认武器，其他 8 种武器需要在游戏中收集硬币购买。</p>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`<h2 id="飞机用武器" tabindex="-1">飞机用武器 <a class="header-anchor" href="#飞机用武器" aria-label="Permalink to &quot;飞机用武器&quot;">​</a></h2><p>飞机关卡中，玩家按下冲刺键会使飞机变小，这个状态下玩家移动速度提升，子弹会变成迷你子弹，且射程变短。</p><p>飞机的武器对于每个角色是固定的，进入 <a href="/game/cuphead/boss/plane/">希尔达博格：齐柏林的威胁</a> 之前解锁飞机形态和武器 1，在 2 岛和糖果夫人旁边的 NPC 对话后解锁武器 2。</p><p><img${ssrRenderAttr("src", _imports_0)} alt="alt text"></p>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("game/cuphead/base/weapons/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  __pageData,
  _sfc_main as default
};
