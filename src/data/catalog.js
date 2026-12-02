export const currentEmployeeId = 'E001'

export const categories = [
  { id: 'research', name: 'Research Publication', points: 500, icon: 'research', tone: 'violet' },
  { id: 'teaching', name: 'Teaching Excellence', points: 300, icon: 'teaching', tone: 'amber' },
  { id: 'mentoring', name: 'Student Mentoring', points: 200, icon: 'mentoring', tone: 'teal' },
  { id: 'innovation', name: 'Innovation', points: 400, icon: 'innovation', tone: 'pink' },
  { id: 'teamwork', name: 'Teamwork', points: 100, icon: 'teamwork', tone: 'blue' },
  { id: 'appreciation', name: 'Peer Appreciation', points: 50, icon: 'appreciation', tone: 'pink' },
  { id: 'development', name: 'Professional Development', points: 100, icon: 'development', tone: 'violet' },
  { id: 'community', name: 'Community Contribution', points: 150, icon: 'community', tone: 'teal' },
]

export const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]))

export const badges = [
  { id: 'research', name: 'Research Champion', target: 2, icon: 'research', tone: 'violet', description: 'Advances scholarship through meaningful publications.' },
  { id: 'teaching', name: 'Teaching Star', target: 3, icon: 'teaching', tone: 'amber', description: 'Creates memorable, effective learning experiences.' },
  { id: 'mentoring', name: 'Best Mentor', target: 2, icon: 'mentoring', tone: 'teal', description: 'Helps students build confidence and reach their goals.' },
  { id: 'teamwork', name: 'Team Player', target: 3, icon: 'teamwork', tone: 'blue', description: 'Builds strong partnerships and helps colleagues succeed.' },
  { id: 'innovation', name: 'Innovation Star', target: 2, icon: 'innovation', tone: 'pink', description: 'Turns original ideas into improvements for the campus.' },
  { id: 'development', name: 'Continuous Learner', target: 2, icon: 'development', tone: 'violet', description: 'Invests in new skills and shares what they learn.' },
  { id: 'community', name: 'Social Impact Champion', target: 2, icon: 'community', tone: 'teal', description: 'Makes a positive contribution beyond the classroom.' },
  { id: 'excellence', name: 'Excellence Award', target: 12, icon: 'excellence', tone: 'amber', description: 'Sustains outstanding contributions across campus life.' },
]

export const rewards = [
  { id: 'cafeteria', name: 'Cafeteria Voucher', cost: 250, icon: 'cafeteria', tone: 'amber', description: 'Enjoy a meal or a coffee break at the campus cafeteria.' },
  { id: 'gift', name: 'Gift Voucher', cost: 500, icon: 'gift', tone: 'pink', description: 'Pick up a little something for yourself with a demo gift voucher.' },
  { id: 'book', name: 'Book Allowance', cost: 600, icon: 'development', tone: 'violet', description: 'Add a professional or academic title to your bookshelf.' },
  { id: 'course', name: 'Professional Course Sponsorship', cost: 1000, icon: 'teaching', tone: 'blue', description: 'Build new skills through a professional course or workshop.' },
  { id: 'conference', name: 'Conference Allowance', cost: 1500, icon: 'teamwork', tone: 'teal', description: 'Put points toward attending an academic conference.' },
  { id: 'grant', name: 'Research Support Grant', cost: 2000, icon: 'research', tone: 'violet', description: 'Support materials and resources for a research project.' },
  { id: 'leave', name: 'Additional Leave Benefit', cost: 2500, icon: 'leave', tone: 'pink', description: 'Redeem a simulated day of additional personal leave.' },
]
