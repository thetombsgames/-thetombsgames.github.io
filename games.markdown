---
layout: page
title: Games
permalink: /games/

---
<head>
<style>
.tag-container {
  display: grid;
  grid-template-columns: auto auto auto auto;
  padding-right: 5px;
}
.tag-container a {
  padding: 10px;
  text-align: left;
}

.tag-link {
  color: #49B69D;
}

</style>

<script>
var aDate = document.querySelector("[mytag]")
function checkWon(date) {
 if (localStorage[String(date) + "_wonGame"]) {
   wonGame = localStorage.getItem(pageKey + "_wonGame")
   if (wonGame === "True") {
    won = document.createElement("div")
    won.textContent = "Test"
   }
   else {
   }
 } else {
    won = document.createElement("div")
    won.textContent = "Failed"
    aDate.prepend(won)
 } 
}
</script> 

</head>


<div id="tags-list">
{% for tag in site.tags %}
  {% assign tag_name = tag | first %}
  {% assign tag_name_pretty = tag_name | replace: "_", "" | capitalize %}
  <div id="#{{ tag_name | slugize }}"></div>
  <h4> {{ tag_name }} </h4>
  <div class="tag-list" class = "tag-container">
    <a name="{{ tag_name | slugize }}"></a>
     {% for post in site.tags[tag_name] %}
       {%- assign date_format = site.minima.date_format | default: "%b %-d" -%}
       {%- assign date = {{ post.date | date: "%Y-%m-%d"}} -%}
          <a href="{{ post.url | relative_url }}" class = "tag-link">
            {{ post.date | date: date_format }}
           </a>
     {% endfor %}
  </div>
{% endfor %}
</div>

