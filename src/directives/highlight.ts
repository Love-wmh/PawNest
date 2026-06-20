import type { Directive, DirectiveBinding } from 'vue'

// 自定义高亮指令
export const vHighlight: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    // 如果绑定值为 true，添加高亮效果
    if (binding.value !== false) {
      el.classList.add('highlight-effect')
    }
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    if (binding.value !== false) {
      el.classList.add('highlight-effect')
    } else {
      el.classList.remove('highlight-effect')
    }
  }
}

export default vHighlight
