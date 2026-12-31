import React, { useEffect } from 'react'
import './style.css'
import 'meilisearch-docsearch/css'

export default function Component() {
  useEffect(() => {
    const lang = document.querySelector('html').lang || 'en'

    const docsearch = require('meilisearch-docsearch').default
    const destroy = docsearch({
      host: 'https://ms-4ebb96f179f0-1619.fra.meilisearch.io',
      apiKey:
        '190ec9871bcfd542c04c540febdf9c00b48b18d1e8e3d07f999daf9ac6425ed2',
      indexUid: 'docs-v1',
      container: '#docsearch',
      searchParams: { filter: [`lang = ${lang}`] },
    })

    return () => destroy()
  }, [])

  return <div id="docsearch" />
}
