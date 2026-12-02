---
layout: default
title: Writing
---

# Writing

<ul class="news-list">
  {% for post in site.posts %}
    {% unless post.url contains '/old/' %}
      <li>
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %Y" }}</time>
        <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      </li>
    {% endunless %}
  {% endfor %}
</ul>
