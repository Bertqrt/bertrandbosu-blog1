---
layout: default
---

<section class="intro">
  <h1>Welcome</h1>
  <p class="bio">{{ site.bio }}</p>
  <p class="find-me">Find Me</p>
  {% include social.html %}
</section>

<div class="feed">
  {% for post in site.posts %}
  <a class="entry" href="{{ post.url | relative_url }}">
    {% include post-meta.html content=post.content date=post.date new=forloop.first series=post.series %}
    <div class="entry-header">
      <h2>{{ post.title }}</h2>
      {% if post.image and post.image != site.default_image %}
      <img src="{{ post.image | relative_url }}" alt="{{ post.title }}" class="entry-thumb" loading="lazy">
      {% endif %}
    </div>
    <p class="hook">{{ post.excerpt | strip_html }}</p>
    {% include written-with.html name=post.written_with %}
  </a>
  {% endfor %}
</div>
