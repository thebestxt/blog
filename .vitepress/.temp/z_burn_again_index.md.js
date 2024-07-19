import { resolveComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"再热血一把","description":"","frontmatter":{"title":"再热血一把","date":"2011-06-07T00:00:00.000Z"},"headers":[],"relativePath":"z/burn_again/index.md","filePath":"z/burn_again/index.md","lastUpdated":1714917225000}');
const _sfc_main = { name: "z/burn_again/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_DateFromFormatter = resolveComponent("DateFromFormatter");
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="再热血一把" tabindex="-1">再热血一把 <a class="header-anchor" href="#再热血一把" aria-label="Permalink to &quot;再热血一把&quot;">​</a></h1>`);
  _push(ssrRenderComponent(_component_DateFromFormatter, null, null, _parent));
  _push(`<p>今天第四节课吧，正当我阿秋一声一个喷嚏过后，大国招呼了我一声。我心想啊，完了，要给我来一轮的。谁成想，出去之后跟我就问，在后面看清了不。我心想，我次！这么霸道呢么！寻思着不能不给面子啊，就说看不太清。然后就说啊，让我上大雷那咋样。我琢磨，现在社会都无偿了吗？思考片刻，说，太靠前了，（第一桌）不用了，在后面能看清。之后内老小子就让我回来了。后来他又让我跟人换。我又不给面子地说不用了。之后他菊花一紧，走了。后来有点后悔，可是吧，也没啥。我早就把这后面当成一个家了。这家不简单！前面有旭旭啦，小怪啦，智障啦，傻瓜啦，笨蛋啦；霞姐啦，strong woman啦；像丛丛，大林，于兆兆，还有随便随时随地想打就打如中，国，移，动一样的75，还有啊打打的二伟，老霸道的脚气神油薛大爷戴夫。不少人呢！要是上前面去，不憋死。没人欣赏我那不着调的桶风歌曲了，没人跟我比脸长了，主要是没有小怪那喵喵叫和丛丛用小怪后背弹奏的啪啪的音乐了。再说，也没规定说后两排座位不让考高中。有人说我骚，我说啊，骚也要骚得有风度。后面让我有的留恋太多，我不想走。谁说我骚，自己走。大雷就是你同桌的新同桌了！我不走，因为还不到时候。这还有人需要我。丛丛说，要是换个地方就不是哥们了，还扯啥。我说啊，要是这都做不到，还做鸡毛哥们。何况前面还有俩人呢。所以，我不走。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("z/burn_again/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
