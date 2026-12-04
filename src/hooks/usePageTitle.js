import { useEffect } from 'react'

const defaultDescription = 'Explore jogos, consoles e acessórios na NEXT LEVEL, uma experiência de e-commerce gamer conceitual da Nyx Studio.'

export function usePageTitle(title, description = defaultDescription) {
  useEffect(() => {
    const pageTitle = title + ' | NEXT LEVEL'
    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', pageTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
  }, [title, description])
}
