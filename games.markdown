---
layout: page
title: Games
permalink: /games/

---
<div id="tags-list">
{% for tag in site.tags %}
  {% assign tag_name = tag | first %}
  {% assign tag_name_pretty = tag_name | replace: "_", " " | capitalize %}
  <div class="tag-list">
    <div id="#{{ tag_name | slugize }}"></div>
    <h4> {{ tag_name }}: </h4>
    <a name="{{ tag_name | slugize }}"></a>
    <ul class="post-list post-list-narrow">
     {% for post in site.tags[tag_name] %}
       {%- assign date_format = site.minima.date_format | default: "%b %-d, %Y" -%}
         <a href="{{ post.url | relative_url }}">
           {{ post.date | date: date_format }} &nbsp;
         </a>
     {% endfor %}
    </ul>
  </div>
{% endfor %}
</div>

