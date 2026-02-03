import React from 'react'
import Section1 from './section1/section1'
import Section2 from './section2/section2'

const App = () => {

  const users = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=...',
    intro: "",
    tag: "Satisfied",
    color:"blue"
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=...',
    intro: "",
    color:"royalpink",
    tag: "Underserved"
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661751450838-9df4f4a5f8fd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=...',
    intro: "",
    color:"red",
    tag: "Underbanked"
  }
];


  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
