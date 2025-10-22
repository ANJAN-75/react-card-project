import React from 'react'

import Card from './components/Card';

export const App = () => {
  const jobOpenings = [
  {
    logo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 50, // $ per hour
    location: "Mountain View, USA"
  },
  {
    logo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Cupertino, USA"
  },
  {
    logo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Redmond, USA"
  },
  {
    logo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Seattle, USA"
  },
  {
    logo: "https://logo.clearbit.com/facebook.com",
    companyName: "Meta (Facebook)",
    datePosted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Menlo Park, USA"
  },
  {
    logo: "https://logo.clearbit.com/ibm.com",
    companyName: "IBM",
    datePosted: "2 weeks ago",
    post: "AI Researcher",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Armonk, USA"
  },
  {
    logo: "https://logo.clearbit.com/oracle.com",
    companyName: "Oracle",
    datePosted: "1 month ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Redwood City, USA"
  },
  {
    logo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 55,
    location: "Palo Alto, USA"
  },
  {
    logo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Los Gatos, USA"
  },
  {
    logo: "https://logo.clearbit.com/spotify.com",
    companyName: "Spotify",
    datePosted: "10 days ago",
    post: "Mobile App Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: 45,
    location: "Stockholm, Sweden"
  }
];

console.log(jobOpenings);


  return (
    <div className='parent'>
      {
        jobOpenings.map((elem)=>{
           return   <Card logo={elem.logo} company={elem.companyName} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}  />
        })
      }
    </div>
  )
}
export default App
