/* Ironline Plumbing — site behaviour. Plain JavaScript, no dependencies.
   Loaded with `defer` on every page; each block only runs if its markup exists. */
(function () {
  'use strict'

  var PHONE = '(555) 214-7700'
  var PHONE_LINK = 'tel:+15552147700'
  var hasObserver = 'IntersectionObserver' in window

  /* ---- Lucide icons used by script-generated markup (same output as the original React icons) ---- */
  function icon(name, size, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-' + name + '" aria-hidden="true">' + inner + '</svg>'
  }
  var ICON_PHONE = icon('phone', 16,
    '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>')
  var ICON_ARROW_RIGHT = icon('arrow-right', 16, '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>')

  function setHidden(el, hidden) {
    if (hidden) el.setAttribute('hidden', '')
    else el.removeAttribute('hidden')
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear()
  })

  /* ---- Mobile menu ---- */
  var menuToggle = document.querySelector('.menu-toggle')
  var mainNav = document.querySelector('.main-nav')
  if (menuToggle && mainNav) {
    var menuIcons = menuToggle.querySelectorAll('svg') // [menu icon, close icon]
    menuToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('is-open')
      menuToggle.setAttribute('aria-expanded', String(open))
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      setHidden(menuIcons[0], open)
      setHidden(menuIcons[1], !open)
    })
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal')
  if (hasObserver) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return
        entry.target.classList.add('reveal-visible')
        revealObserver.unobserve(entry.target)
      })
    }, { threshold: 0.1 })
    reveals.forEach(function (el) { revealObserver.observe(el) })
  } else {
    reveals.forEach(function (el) { el.classList.add('reveal-visible') })
  }

  /* ---- Sticky call/book bar (home page: appears once the hero scrolls out of view) ---- */
  var hero = document.getElementById('home-hero')
  var stickyBar = document.querySelector('.sticky-actions')
  if (hero && stickyBar && hasObserver) {
    new IntersectionObserver(function (entries) {
      var visible = !entries[0].isIntersecting
      stickyBar.classList.toggle('sticky-visible', visible)
      stickyBar.setAttribute('aria-hidden', String(!visible))
    }, { threshold: 0.12 }).observe(hero)
  }

  /* ---- "Is it an emergency?" checker (home page) ---- */
  var checker = document.querySelector('[data-checker]')
  if (checker) {
    var GAS_QUESTION = 'Do you smell gas?'
    var rows = checker.querySelectorAll('.checker-question')
    var answers = {} // question text -> true (yes) / false (no)

    var statusHtml = function () {
      var answered = Object.keys(answers).length
      var anyYes = Object.keys(answers).some(function (q) { return answers[q] })

      if (answers[GAS_QUESTION] === true) {
        return '<div class="checker-result gas-warning"><strong>Smell gas? Leave the house now.</strong>' +
          "<span>Don't use switches or phones inside. Once you're outside, call your gas utility or 911. Then call us for plumbing help.</span>" +
          '<a href="' + PHONE_LINK + '">' + ICON_PHONE + ' Call Ironline: ' + PHONE + '</a></div>'
      }
      if (anyYes) {
        return '<div class="checker-result"><strong>This needs a plumber now.</strong>' +
          '<span>Our on-call crew is ready around the clock.</span>' +
          '<a href="' + PHONE_LINK + '">' + ICON_PHONE + ' Call now: ' + PHONE + '</a></div>'
      }
      if (answered === rows.length) {
        return '<div class="checker-result"><strong>No immediate emergency detected.</strong>' +
          "<span>Let's find a convenient time to take a look.</span>" +
          '<a href="contact.html">Book a visit ' + ICON_ARROW_RIGHT + '</a></div>'
      }
      return '<div class="checker-progress"><span>' + answered + ' of 4 answered</span>' +
        '<div class="progress-track"><i style="width:' + answered * 25 + '%"></i></div></div>'
    }

    var updateChecker = function () {
      rows.forEach(function (row) {
        var question = row.querySelector('span').textContent
        var buttons = row.querySelectorAll('.yes-no button') // [Yes, No]
        buttons[0].classList.toggle('selected', answers[question] === true)
        buttons[1].classList.toggle('selected', answers[question] === false)
      })
      var template = document.createElement('template')
      template.innerHTML = statusHtml()
      checker.querySelector('.checker-progress, .checker-result').replaceWith(template.content.firstElementChild)
    }

    rows.forEach(function (row) {
      var question = row.querySelector('span').textContent
      var buttons = row.querySelectorAll('.yes-no button')
      buttons[0].addEventListener('click', function () { answers[question] = true; updateChecker() })
      buttons[1].addEventListener('click', function () { answers[question] = false; updateChecker() })
    })
  }

  /* ---- Contact form (demo only: shows a confirmation, sends nothing) ---- */
  var contactForm = document.querySelector('[data-contact-form]')
  var contactSuccess = document.querySelector('[data-contact-success]')
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault()
      setHidden(contactForm, true)
      setHidden(contactSuccess, false)
    })
    contactSuccess.querySelector('[data-contact-reset]').addEventListener('click', function () {
      contactForm.reset()
      setHidden(contactSuccess, true)
      setHidden(contactForm, false)
    })
  }
})()
