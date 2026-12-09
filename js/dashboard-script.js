'use strict'

/*
 The following is what i what to happen on the dashboard.

 1. When a user signs in or creates an account,
 The user is logged in to the dashboard page. 
 Where they have access as a root user.

 2.When a user clicks on a nav item from the side nav, the item should display its content on the display portion of the dashboard.

 PSEUDOCODE
1. logged in users have access to the dashboard
2. Nav items display content when clicked.
3. Initial page is the dashboard page. 
*/



// Select all navigation links regardless of their exact position within the list item
const navItems = document.querySelectorAll('.side-nav__list-item')

const pages = {
  home: document.querySelector('#home-page'),
  account: document.querySelector('#account-page'),
  notification: document.querySelector('#notification-page'),
  billing: document.querySelector('#billing-page'),
  security: document.querySelector('#security-page'),
}

// Default home page
const defaultPage = pages['home'];
if(defaultPage) {
defaultPage.classList.add('dashboard-active-page')

}


function displayPageContent(navLink) {
  if (navLink) {
    navLink.addEventListener('click', (e) => {
      e.preventDefault()
      // Remove active class from all pages
      Object.values(pages).forEach((page) => {
        if (page) page.classList.remove('dashboard-active-page');
      })


      // Add active class to the corresponding page
      const selectedPage = pages[navLink.id]

      if (selectedPage) {
        selectedPage.classList.add('dashboard-active-page');
      }


    })
  }
}

// Iterate over navItems and attach event listeners
navItems.forEach(navLink => displayPageContent(navLink))
