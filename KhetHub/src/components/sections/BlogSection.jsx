import { blogPosts } from '../../data/content'

function BlogSection() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Knowledge Hub</div>
            <h2>Insights from the field</h2>
          </div>
          <a href="#" className="btn btn-secondary">
            All articles
          </a>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div className="blog-card" key={post.title}>
              <div className={`blog-thumb ${post.tone}`}>{post.emoji}</div>
              <div className="blog-body">
                <div className="blog-tag">{post.tag}</div>
                <div className="blog-title">{post.title}</div>
                <div className="blog-meta">{post.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogSection
