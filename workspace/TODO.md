<instructions>
This file powers chat suggestion chips. Keep it focused and actionable.

# Be proactive
- Suggest ideas and things the user might want to add *soon*. 
- Important things the user might be overlooking (SEO, more features, bug fixes). 
- Look specifically for bugs and edge cases the user might be missing (e.g., what if no user has logged in).

# Rules
- Each task must be wrapped in a "<todo id="todo-id">" and "</todo>" tag pair.
- Inside each <todo> block:
  - First line: title (required)
  - Second line: description (optional)
- The id must be a short stable identifier for the task and must not change when you rewrite the title or description.
- You should proactively review this file after each response, even if the user did not explicitly ask, maintain it if there were meaningful changes (new requirement, task completion, reprioritization, or stale task cleanup).
- Think BIG: suggest ambitious features, UX improvements, technical enhancements, and creative possibilities.
- Balance quick wins with transformative ideas — include both incremental improvements and bold new features.
- Aim for 3-5 high-impact tasks that would genuinely excite the user.
- Tasks should be specific enough to act on, but visionary enough to inspire.
- Remove or rewrite stale tasks when completed, obsolete, or clearly lower-priority than current work.
- Re-rank by impact and user value, not just urgency.
- Draw inspiration from the project's existing features — what would make them 10x better?
- Don't be afraid to suggest features the user hasn't explicitly mentioned.
</instructions>


<todo id="google-search-console">
Submit updated sitemap to Google Search Console
The sitemap now has all 39 song pages with Bible verse SEO — submit it at search.google.com/search-console so Google indexes every lyric page and verse reference.
</todo>

<todo id="social-submit-sitemap">
Resubmit sitemap to Google Search Console
All 39 song URLs changed from hash (#lyrics/...) to real paths (/lyrics/...) — resubmit the sitemap at search.google.com/search-console so Google re-indexes everything under the new URLs.
</todo>

<todo id="mobile-responsive">
Improve mobile responsiveness
The layout uses fixed min-widths (980px) — consider making it fluid for smaller screens.
</todo>

<todo id="about-press-photos">
Add press photos gallery to About page
A grid of 3–4 high-quality band/live photos on the About page would make it feel more professional for press and booking inquiries.
</todo>

<todo id="booking-contact-form">
Add a booking/contact form to About page
Replace or supplement the mailto link with an inline form (name, email, message) so inquiries don&#39;t require opening an email client.
</todo>
