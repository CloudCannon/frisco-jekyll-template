---
title: How I made this personal website (and only cried a little)
date: 2025-07-22
description: From Jekyll setup nightmares to multi-image background fades - a technical deep dive into building my first personal website
categories:
  - tech
image: 
---
Vancouver, BC

Cheers to my ✨ first ever ✨ blog post! I'm normally not a blogger, as I much prefer journaling to myself. Nevertheless, I'd love a place to yap about things I'm excited about, so welcome aboard!

I recently launched my personal website (yay!), and what started as “just a simple online portfolio to learn React” ended up being one of the most unexpectedly rewarding (and humbling) projects I’ve done (although I didn't use React to build this at all). I thought I’d write up a behind-the-scenes look at how I built it: what worked, what didn’t, and the little things I learned along the way.

### My Approach: Pragmatic Over Perfect

I've attempted building my personal websites many times in the past; none of them succeeded. I think the reason is I could not get pass the aesthetic barrier. Starting a website anew, without any .css classes, and having to figure out all the rigorous styling while looking at the scrappy, ugly website? I'd rather die.

But one of my biggest summer goals was to build a personal website that I'd be happy about. So, instead of getting lost in the weeds of learning every shiny new framework, I set some strict criteria:

1. **Low learning curve:** I wanted to focus on content, not fighting tools
2. **Fast deployment:** From code to live site within a day
3. **Templated-first:** Beautiful design from the beginning
4. **Free hosting service:** I'm broke, sue me
5. **Future upscale:** Could scale up later without rebuilding from scratch, in case I decide to revamp the website with React, Tailwind CSS, or other fancy tech stacks

After digging around, I landed on **Jekyll + GitHub Pages**! Static site generation with free hosting? Sold. And look at what I've built!

**Theme Used:** [Jekyll Frisco](https://github.com/CloudCannon/frisco-jekyll-template) - clean, minimal, and mobile-responsive out of the box.

### Setup Hell: When Ruby Versions Attack

Setting up Jekyll on macOS was... an ordeal. What was supposed to be as simple as:

```
brew install ruby
gem install bundler jekyll
bundle install
bundle exec jekyll serve
```

quickly spiraled into a rabbit hole of version mismatches.

The original template I used relied on an older version of Bundler (1.16.4), which didn’t play nicely with the latest version of Ruby installed via Homebrew (at the time, Ruby 3.4.x). Some gems in the theme had deprecated dependencies, and the Gemfile.lock didn't align with modern Ruby standards.

To fix this, I decided to downgrade Ruby to a more compatible version, using rbenv:

```
brew install rbenv
rbenv install 3.2.2
rbenv global 3.2.2
```

Then I configured my shell to use rbenv:

```
echo 'eval "$(rbenv init - zsh)"' >> ~/.zshrc
source ~/.zshrc
```

However, things still weren’t smooth. Even though I specified Ruby 3.2.2, running ```ruby -v``` showed 2.6.10, which turned out to be the macOS system Ruby. This meant that my shell wasn’t actually using the rbenv version yet, which explained why installing gems required ```sudo```. This is a big no-no, since modifying system Ruby can break macOS.

After troubleshooting, I realized I hadn’t fully initialized rbenv in my terminal session. Once I sourced my shell config properly and verified with ```which ruby``` that I was indeed using the rbenv Ruby path, things started working.

But of course, another issue popped up: Bundler version mismatches. The system had Bundler 2.6.x, which was incompatible with the Ruby version I was now using (2.7.8 at one point due to a misconfigured global version). When I ran ```gem install bundler```, I got:

```
The last version of bundler (>= 0) to support your Ruby & RubyGems was 2.4.22. Try installing it with `gem install bundler -v 2.4.22`

bundler requires Ruby version >= 3.1.0. The current ruby version is 2.7.8.225.
```

to which, I only had to install the correct Bundler version as stated in the error message. 

Finally, I was able to run ```bundle install``` to set up the specific gems my Jekyll theme needs. After that, ```bundle exec jekyll serve``` spun up the local server without issue!

Honestly, the setup caused the most headache, and is also the most demotivated part for me. Once I got through this phase, playing around with the theme and personalized it to my liking was such a fun journey!

### Design Philosophy: Template + Personality

I kept what worked and completely modified what didn't:
#### ✅ What I Kept:
- Hero sections with full-screen backgrounds
- Smooth CSS transitions and fade effects
- Vertical scrolling structure with fixed navigation
- Mobile-responsive grid system

#### 🔧 What I Changed:
- Content structure: Added dedicated About, Projects, and Blog sections
- Navigation: Simplified menu with better mobile UX

#### 💀 What I Removed:
- Template branding and placeholder content
- Bloated CSS - I trimmed ~30% of unused styles

BIG tip: Do not edit files in the _site directory! That folder gets auto-generated every time you build. Learned that the hard way :( Also, since these _site files are the ones actually being rendered (not the files you make changes on), be careful with the filepaths!

### Technical Deep Dive: Multi-Image Background Fade System

The coolest feature I implemented was a dynamic background system that changes images as you scroll through sections. Here's how it works:

#### HTML Structure:

```html
<div class="background-fade-container">
    <div class="background-fade-image active" style="background-image: url('../images/about-1.jpeg');" id="bg-1"></div>
    <div class="background-fade-image" style="background-image: url('../images/about-2.jpeg');" id="bg-2"></div>
    <div class="background-fade-image" style="background-image: url('../images/about-3.jpg');" id="bg-3"></div>
    <!-- More background images... -->
</div>

<section class="hero" id="section-1">
    <!-- Content -->
</section>
<section class="hero" id="section-2">
    <!-- Content -->
</section>
```

#### CSS Implementation:

```css
.background-fade-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1; /* Behind all content */
    overflow: hidden;
}

.background-fade-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    opacity: 0; /* Hidden by default */
    transition: opacity 0.7s ease-in-out;
    will-change: opacity; /* Performance hint */
}

.background-fade-image.active {
    opacity: 1; /* Show active background */
}
```

#### JavaScript Magic:
```javascript
document.addEventListener('DOMContentLoaded', () => {
    const contentSections = document.querySelectorAll('.hero');
    const backgroundImages = document.querySelectorAll('.background-fade-image');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionIndex = Array.from(contentSections).indexOf(entry.target);
                const currentBg = backgroundImages[sectionIndex];
                
                // Remove active class from all backgrounds
                backgroundImages.forEach(bg => bg.classList.remove('active'));
                
                // Activate current background
                if (currentBg) {
                    currentBg.classList.add('active');
                }
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Trigger when 50% of section is visible
    });

    // Observe all content sections
    contentSections.forEach(section => {
        observer.observe(section);
    });
});
```

**Why This Approach Works:**
- **Performance:** Uses CSS transforms and opacity (GPU-accelerated)
- **Smooth:** Intersection Observer prevents janky scroll events
- **Flexible:** Easy to add/remove background images
- **Accessible:** Doesn't interfere with screen readers

### Hosting with GitHub Pages
This part was actually smooth. After pushing my code to a (username).github.io repo, GitHub automatically built and deployed it. Neat!

### Final Touches & Lessons Learned
Before launching, I:
- Ran everything through Lighthouse for performance/accessibility checks.
- Wrote alt text for every image (because ✨ inclusive design ✨).
- Added basic SEO: <meta> tags, social link previews, and good titles.

#### Things I learned:
- Jekyll is powerful but not super beginner-friendly.
- Don't edit _site/. It's like editing your build/ folder in React.
- Test on multiple browsers. Rendering quirks are real.
- GitHub Pages is free hosting magic.
- Sometimes it's easier to delete a broken feature than fix it.
- CSS inheritance can be really unintuitive, especially across nested sections
- Z-index bugs are often not bugs, just misunderstood stacking contexts

#### Writing clean HTML is still a superpower
- You don’t need React to make something look and feel modern

### What’s Next?
Maybe light/dark mode. Maybe I’ll embed a cat cam. Or maybe I'll neglect the website and go on to check off other items on my bucket list. Who knows?

For now, I’m just happy this site exists. It’s like my digital living room - neat, cozy, with just a touch of chaos ❤️

### That's it!
Thanks for reading! (I totally didn't get lazy midway and shorten the technical deep dive part, but) If you are building something similar and would love to share with me, please don't hesitate to contact me through the channels listed on my homepage! I'd love to see your work blooms :)