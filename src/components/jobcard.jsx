import { Bookmark } from 'lucide-react';
const JobCard = ({ job }) => {
  return (
     <div className='Card'>
        <div className='Card-Header'>
          <img src={job.cimg} alt={job.alt} />  
          <button>Save <Bookmark /></button>
        </div>
        <div className='Card-Body'>
          <h2>{job.cname} <span>5 days ago</span></h2>
          <h3>{job.crole}</h3>
          <div>
            <h4>part time</h4>
            <h4>Full time</h4>
          </div>
        </div>
        <div className='Card-Footer'>
          <div>
          <h2>{job.cincome}</h2>
          <p>{job.clocationindia}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default JobCard