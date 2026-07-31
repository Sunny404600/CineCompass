import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { getMockPosts } from '../data/mockPosts.js'
import { mockMovies } from '../data/mockMovies.js'

function formatTimeAgo(dateStr, t) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = Math.floor((now - date) / 1000)

  if (diff < 60) return t('ago_now')
  if (diff < 3600) return `${Math.floor(diff / 60)} ${t('ago_min')}`
  if (diff < 7200) return `1 ${t('ago_hour')}`
  if (diff < 86400) return `${Math.floor(diff / 3600)} ${t('ago_hours')}`
  if (diff < 172800) return `1 ${t('ago_day')}`
  return `${Math.floor(diff / 86400)} ${t('ago_days')}`
}

const categories = [
  { key: 'all', label: 'filter_all' },
  { key: 'review', label: 'cat_review' },
  { key: 'discussion', label: 'cat_discussion' },
  { key: 'recommendation', label: 'cat_recommendation' },
  { key: 'question', label: 'cat_question' },
  { key: 'news', label: 'cat_news' },
]

const sorts = [
  { key: 'latest', label: 'sort_latest' },
  { key: 'hot', label: 'sort_hot' },
  { key: 'top', label: 'sort_top' },
]

export default function Community() {
  const { t, lang } = useLang()
  const [posts, setPosts] = useState(() => getMockPosts('latest'))
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeSort, setActiveSort] = useState('latest')
  const [showForm, setShowForm] = useState(false)
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'discussion' })
  const [replyingTo, setReplyingTo] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [expandedPost, setExpandedPost] = useState(null)

  const getMovieById = (id) => mockMovies.find(m => m.id === id)

  const filteredPosts = activeCategory === 'all'
    ? posts
    : posts.filter(p => p.category === activeCategory)

  const handleSort = (sortKey) => {
    setActiveSort(sortKey)
    setPosts(getMockPosts(sortKey))
  }

  const handleLike = (postId, replyId = null) => {
    setPosts(prev => prev.map(post => {
      if (post.id !== postId) return post
      if (replyId) {
        return {
          ...post,
          replies: post.replies.map(r =>
            r.id === replyId ? { ...r, likes: r.likes + 1 } : r
          )
        }
      }
      return { ...post, likes: post.likes + 1 }
    }))
  }

  const handleSubmitPost = (e) => {
    e.preventDefault()
    if (!newPost.title.trim() || !newPost.content.trim()) return

    const post = {
      id: Date.now(),
      author: lang === 'zh' ? '游客' : 'Guest',
      authorAvatar: '👤',
      category: newPost.category,
      title: newPost.title,
      titleZh: newPost.title,
      content: newPost.content,
      contentZh: newPost.content,
      movieId: null,
      likes: 0,
      views: 1,
      createdAt: new Date().toISOString(),
      replies: [],
    }

    setPosts(prev => [post, ...prev])
    setNewPost({ title: '', content: '', category: 'discussion' })
    setShowForm(false)
  }

  const handleReply = (postId) => {
    if (!replyText.trim()) return
    setPosts(prev => prev.map(post => {
      if (post.id !== postId) return post
      return {
        ...post,
        replies: [...post.replies, {
          id: Date.now(),
          author: lang === 'zh' ? '游客' : 'Guest',
          authorAvatar: '👤',
          content: replyText,
          contentZh: replyText,
          likes: 0,
          createdAt: new Date().toISOString(),
        }]
      }
    }))
    setReplyText('')
    setReplyingTo(null)
  }

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'review': return 'bg-gb-red-50 text-gb-red-700 border-gb-red-200'
      case 'discussion': return 'bg-gb-gold-50 text-gb-gold-700 border-gb-gold-200'
      case 'recommendation': return 'bg-gb-mint-50 text-gb-mint-700 border-gb-mint-200'
      case 'question': return 'bg-gb-blue-50 text-gb-blue-700 border-gb-blue-200'
      case 'news': return 'bg-gb-purple-50 text-gb-purple-700 border-gb-purple-200'
      default: return 'bg-gb-cream-100 text-gb-dark-500 border-gb-cream-200'
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-gb-dark-900 mb-2">
          {t('community_title')}
        </h1>
        <p className="text-gb-dark-400">{t('community_subtitle')}</p>
      </div>

      {/* New Post Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
          </svg>
          {t('new_post')}
        </button>
      </div>

      {/* New Post Form */}
      {showForm && (
        <form onSubmit={handleSubmitPost} className="bg-white border border-gb-cream-200 rounded-gb-lg p-6 mb-8 shadow-gb animate-slide-up">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gb-dark-700 mb-1.5">{t('post_title_placeholder')}</label>
              <input
                type="text"
                value={newPost.title}
                onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                className="input-gb w-full"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gb-dark-700 mb-1.5">{t('post_category')}</label>
              <select
                value={newPost.category}
                onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                className="input-gb w-full"
              >
                {categories.filter(c => c.key !== 'all').map(c => (
                  <option key={c.key} value={c.key}>{t(c.label)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gb-dark-700 mb-1.5">{t('post_content_placeholder')}</label>
              <textarea
                value={newPost.content}
                onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                rows={4}
                className="input-gb w-full resize-none"
                required
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">{t('publish')}</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gb-dark-500 border border-gb-cream-200 rounded-gb hover:bg-gb-cream-100 transition-colors">
                {t('cancel')}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-1.5 rounded-gb text-xs font-medium border transition-all ${
                activeCategory === cat.key
                  ? 'bg-gb-red-700 text-white border-gb-red-700 shadow-gb'
                  : 'bg-white text-gb-dark-500 border-gb-cream-200 hover:border-gb-gold-300'
              }`}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {sorts.map((sort) => (
            <button
              key={sort.key}
              onClick={() => handleSort(sort.key)}
              className={`px-3 py-1.5 rounded-gb text-xs font-medium transition-all ${
                activeSort === sort.key
                  ? 'text-gb-red-700 bg-gb-red-50'
                  : 'text-gb-dark-400 hover:text-gb-dark-600'
              }`}
            >
              {t(sort.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 bg-white border border-gb-cream-200 rounded-gb-lg">
            <p className="text-gb-dark-400">{t('no_posts')}</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="ticket-stub bg-white overflow-hidden card-gb">
              <div className="p-5">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gb-gold-100 to-gb-gold-200 flex items-center justify-center text-xl">
                      {post.authorAvatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-gb-dark-700">{post.author}</span>
                        <span className={`px-2 py-0.5 rounded-gb text-xs border ${getCategoryColor(post.category)}`}>
                          {t(`cat_${post.category}`)}
                        </span>
                      </div>
                      <span className="text-xs text-gb-cream-400">{formatTimeAgo(post.createdAt, t)}</span>
                    </div>
                  </div>
                  {post.movieId && (
                    <Link
                      to={`/movie/${post.movieId}`}
                      className="flex items-center gap-1.5 text-xs text-gb-red-700 hover:text-gb-red-800 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/>
                      </svg>
                      {getMovieById(post.movieId)?.title}
                    </Link>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold text-gb-dark-900 mb-2">
                  {lang === 'zh' && post.titleZh ? post.titleZh : post.title}
                </h3>

                {/* Content */}
                <p className="text-sm text-gb-dark-500 leading-relaxed mb-4">
                  {lang === 'zh' && post.contentZh ? post.contentZh : post.content}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-sm text-gb-cream-500 hover:text-gb-red-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                    <span>{post.likes}</span>
                  </button>
                  <button
                    onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 text-sm text-gb-cream-500 hover:text-gb-dark-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                    </svg>
                    <span>{post.replies.length} {t('replies')}</span>
                  </button>
                  <span className="flex items-center gap-1.5 text-sm text-gb-cream-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    <span>{post.views}</span>
                  </span>
                </div>

                {/* Replies */}
                {expandedPost === post.id && (
                  <div className="mt-4 pt-4 border-t border-gb-cream-200">
                    <div className="space-y-3">
                      {post.replies.map((reply) => (
                        <div key={reply.id} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gb-cream-100 to-gb-cream-200 flex items-center justify-center text-sm flex-shrink-0">
                            {reply.authorAvatar}
                          </div>
                          <div className="flex-1 bg-gb-cream-50 rounded-gb p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gb-dark-700">{reply.author}</span>
                              <span className="text-xs text-gb-cream-400">{formatTimeAgo(reply.createdAt, t)}</span>
                            </div>
                            <p className="text-sm text-gb-dark-500 leading-relaxed">
                              {lang === 'zh' && reply.contentZh ? reply.contentZh : reply.content}
                            </p>
                            <button
                              onClick={() => handleLike(post.id, reply.id)}
                              className="mt-1.5 flex items-center gap-1 text-xs text-gb-cream-500 hover:text-gb-red-700 transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                              </svg>
                              <span>{reply.likes}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Reply Form */}
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={t('reply_placeholder')}
                        className="input-gb flex-1"
                        onKeyDown={(e) => e.key === 'Enter' && handleReply(post.id)}
                      />
                      <button
                        onClick={() => handleReply(post.id)}
                        className="btn-primary px-4 py-2"
                      >
                        {t('send_reply')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
