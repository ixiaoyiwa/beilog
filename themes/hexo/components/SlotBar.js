
import { useRouter } from 'next/router'
import { useGlobal } from '@/lib/global'
import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/config'

const introMap = {
  '展信安': '见字如面，借一点慢下来的仪式感，让故事有处可放，让心事有处可安。',
  'Letters': '见字如面，借一点慢下来的仪式感，让故事有处可放，让心事有处可安。',
  '碎碎念': '一闪念、一程路、几帧光影……录成声音日记，慢慢拼凑出真实的自己。',
  'Musings': '一闪念、一程路、几帧光影……录成声音日记，慢慢拼凑出真实的自己。',
  '慢漫聊': '把生活里的琐碎，慢慢聊出点滋味。要是有一句，说到你心里，就够了。',
  'Talks': '把生活里的琐碎，慢慢聊出点滋味。要是有一句，说到你心里，就够了。',
  '特别场': '声音剧场、跨界联动……酒馆不只有老朋友，偶尔也有新面孔、新玩法。',
  'Encores': '声音剧场、跨界联动……酒馆不只有老朋友，偶尔也有新面孔、新玩法。'
}

const categoryDefinitions = [
  { id: 'Letters', name: '展信安', icon: 'far fa-folder-open', aliases: ['Letters', '展信安'] },
  { id: 'Musings', name: '碎碎念', icon: 'far fa-folder-open', aliases: ['Musings', '碎碎念'] },
  { id: 'Talks', name: '慢漫聊', icon: 'far fa-folder-open', aliases: ['Talks', '慢漫聊'] },
  { id: 'Encores', name: '特别场', icon: 'far fa-folder-open', aliases: ['Encores', '特别场'] }
]

export default function SlotBar({ categoryOptions = [] }) {
  const router = useRouter()
  const { locale } = useGlobal()
  const [activeCategory, setActiveCategory] = useState('')

  useEffect(() => {
    const currentPath = router.asPath || ''
    const matchedCategory = categoryDefinitions.find(category =>
      category.aliases.some(alias =>
        currentPath.toLowerCase().includes(alias.toLowerCase())
      )
    )
    setActiveCategory(matchedCategory?.id || '')
  }, [router.asPath])

  const categories = categoryDefinitions.filter(category => {
    if (!categoryOptions?.length) return true
    return categoryOptions.some(option => {
      const name = typeof option === 'string' ? option : option.name
      return category.aliases.some(alias =>
        String(name || '').toLowerCase() === alias.toLowerCase()
      )
    })
  })

  return (
    <div className='slot-bar'>
      <div className='slot-bar-list'>
        {categories.map(category => (
          <button
            key={category.id}
            className={`slot-bar-item ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => router.push(`/category/${category.id}`)}
          >
            <i className={category.icon} />
            <span>{category.name}</span>
          </button>
        ))}
      </div>
      {activeCategory && (
        <div className='slot-bar-intro'>
          {introMap[activeCategory] || ''}
        </div>
      )}
    </div>
  )
}
