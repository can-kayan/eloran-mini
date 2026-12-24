---
baslik: Support and Contact
menu_adi: Support
aciklama: Help and contact for Eloran Mini.
menude: true
altbilgide: true
sira: 5
korumali: true
karsilik: /destek/
---
{% assign a = site.data.ayarlar %}
Having a problem, or an idea for us? Write to us and we will get back to you as soon as we can.

**Email:** {% include eposta.html %}

We can help faster if you tell us:

- The make and model of your phone
- The app version (at the very bottom of the Menu screen)
- What you did and what happened, with a screenshot if possible

## Questions and answers

{% for s in site.data.sss_en %}
**{{ s.soru }}**  
{{ s.cevap }}
{% endfor %}

## Useful links

- [Privacy Policy]({{ '/en/privacy/' | relative_url }})
- [Deleting your data]({{ '/en/delete-data/' | relative_url }})
- [Terms of Use]({{ '/en/terms/' | relative_url }})
- For businesses with a team: [Eloran]({{ a.eloran_url }})
