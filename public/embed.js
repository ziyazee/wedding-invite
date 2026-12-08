(function () {
  var script = document.currentScript
  if (!script) return

  var origin = new URL(script.src, window.location.href).origin
  var targetId = script.getAttribute('data-target')
  var bg = script.getAttribute('data-bg')
  var text = script.getAttribute('data-text')
  var title = script.getAttribute('data-title')

  var params = new URLSearchParams()
  if (bg) params.set('bg', bg)
  if (text) params.set('text', text)
  if (title === 'false' || title === '0') params.set('title', '0')

  var query = params.toString()
  var iframe = document.createElement('iframe')
  iframe.src = origin + '/embed/templates' + (query ? '?' + query : '')
  iframe.title = 'Wedding Invitation Templates'
  iframe.loading = 'lazy'
  iframe.setAttribute('allowtransparency', 'true')
  iframe.style.width = '100%'
  iframe.style.minHeight = '700px'
  iframe.style.border = '0'
  iframe.style.display = 'block'
  iframe.style.background = 'transparent'

  var container = targetId ? document.getElementById(targetId) : null
  if (container) {
    container.appendChild(iframe)
  } else if (script.parentNode) {
    script.parentNode.insertBefore(iframe, script)
  }

  window.addEventListener('message', function (event) {
    if (event.origin !== origin || event.source !== iframe.contentWindow) return
    if (!event.data || event.data.type !== 'shaadi-templates-resize') return
    var height = Number(event.data.height)
    if (height > 0) {
      iframe.style.height = height + 'px'
    }
  })
})()
