import { categoryById, rewards } from './catalog.js'
import { syncEmployeeStats } from '../utils/metrics.js'

const faculty = [
  ['Dr. Ananya Sharma', 'AS', 'Computer Science', 'Associate Professor', 'violet'],
  ['Dr. Rohan Mehta', 'RM', 'Management', 'Professor', 'blue'],
  ['Prof. Priya Kapoor', 'PK', 'Engineering', 'Assistant Professor', 'pink'],
  ['Dr. Samar Iyer', 'SI', 'Computer Science', 'Assistant Professor', 'teal'],
  ['Dr. Diya Batra', 'DB', 'Commerce', 'Associate Professor', 'amber'],
  ['Prof. Neel Sethi', 'NS', 'Management', 'Assistant Professor', 'violet'],
  ['Dr. Ira Kulkarni', 'IK', 'Humanities', 'Professor', 'pink'],
  ['Prof. Aarav Rao', 'AR', 'Engineering', 'Associate Professor', 'blue'],
  ['Dr. Kavya Narang', 'KN', 'Commerce', 'Assistant Professor', 'teal'],
  ['Prof. Vihaan Nair', 'VN', 'Humanities', 'Assistant Professor', 'amber'],
]

const posts = [
  [1, 0, 'research', 0, 'Congratulations on the publication about accessible coding labs. Your practical evaluation framework is already helping our teaching teams.'],
  [2, 0, 'teaching', 0, 'Your live debugging sessions helped first-year students connect algorithms to real projects. Thank you for sharing the lesson plan with us.'],
  [0, 3, 'innovation', 0, 'The new lab reservation prototype removed a lot of back-and-forth for students and faculty. Thank you for taking it from idea to pilot.'],
  [4, 0, 'mentoring', 1, 'You encouraged our capstone students to rehearse their pitch and gave each team thoughtful feedback before the showcase.'],
  [6, 4, 'community', 1, 'Thank you for leading the financial literacy session for local learners and making the material approachable.'],
  [1, 0, 'teaching', 1, 'The refreshed assessment rubric gave students clearer feedback and helped our reviewers stay consistent.'],
  [7, 2, 'teamwork', 1, 'Your coordination across labs kept the design showcase running smoothly, even when the schedule changed.'],
  [3, 0, 'research', 2, 'The paper on peer-supported programming made a complicated subject accessible. Thanks for mentoring the student co-authors.'],
  [0, 6, 'teaching', 2, 'Your seminar made the topic lively and approachable. The student-led discussion was a standout.'],
  [2, 0, 'mentoring', 2, 'Your weekly capstone check-ins helped students set realistic goals and finish their prototypes on time.'],
  [8, 0, 'teamwork', 2, 'Thank you for getting colleagues from three departments together to run the campus case competition.'],
  [5, 8, 'development', 2, 'The short session you ran on spreadsheet modelling helped our teams improve their classroom exercises.'],
  [0, 1, 'appreciation', 3, 'I appreciated the time you spent reviewing the course outline before the curriculum meeting.'],
  [3, 0, 'teamwork', 3, 'Thanks for helping our team coordinate lab assistants and equipment during the student hackathon.'],
  [7, 3, 'research', 3, 'Congratulations on presenting the comparative evaluation at the faculty research colloquium.'],
  [9, 6, 'community', 3, 'You made the community reading workshop welcoming to participants at every confidence level.'],
  [5, 0, 'development', 4, 'Your session after the accessibility workshop gave us practical ideas we could apply to our course material.'],
  [0, 7, 'innovation', 4, 'The reusable sensor kit made the first-year prototyping exercise easier to teach and replicate.'],
  [2, 5, 'teamwork', 4, 'Thank you for sharing your team’s planning templates for the interdisciplinary project week.'],
  [4, 0, 'community', 5, 'You made time to run a digital safety workshop for local school students and answered every question patiently.'],
  [8, 4, 'teaching', 5, 'The mock audit gave students an engaging way to practice before the final assessment.'],
  [6, 9, 'mentoring', 5, 'Thank you for helping students revise their abstracts for the campus writing symposium.'],
]

const pending = [
  [3, 0, 'teaching', 0, 'The new lab feedback sessions helped students understand their mistakes and revise their work with confidence.'],
  [8, 7, 'innovation', 0, 'Your low-cost monitoring prototype made it easier for final-year students to collect and compare their lab data.'],
  [6, 5, 'teamwork', 0, 'Thank you for coordinating the guest speakers and volunteers for the interdisciplinary teaching workshop.'],
]

function demoDate(monthsAgo, dayOffset = 0) {
  const now = new Date()
  if (monthsAgo === 0) {
    const hourOffset = (dayOffset + 1) * 0.5
    return new Date(now.getTime() - hourOffset * 60 * 60 * 1000).toISOString()
  }

  return new Date(now.getFullYear(), now.getMonth() - monthsAgo, 24 - dayOffset, 10, 0).toISOString()
}

export function createDemoData() {
  const employees = faculty.map(([name, initials, department, designation, tone], index) => ({
    id: `E${String(index + 1).padStart(3, '0')}`, name, initials, department, designation, tone,
  }))

  function nomination([sender, recipient, categoryId, month, message], index, status) {
    const createdAt = demoDate(month, index % 10)
    return {
      id: `${status}-${index + 1}`,
      senderId: employees[sender].id,
      recipientId: employees[recipient].id,
      categoryId,
      points: categoryById[categoryId].points,
      message,
      status,
      createdAt,
      reviewedAt: status === 'pending' ? null : createdAt,
      likes: status === 'approved' && index < 6 ? [employees[5].id, employees[7].id] : [],
      comments: index === 0 && status === 'approved' ? [
        { id: 'comment-1', authorId: employees[3].id, message: 'Well deserved! The evaluation framework was especially useful.', createdAt },
      ] : [],
    }
  }

  const approved = posts.map((post, index) => nomination(post, index, 'approved'))
  const nominations = [
    ...approved,
    ...pending.map((post, index) => nomination(post, index, 'pending')),
    nomination([9, 5, 'appreciation', 2, 'Thanks for sharing the workshop slides with our faculty group.'], 0, 'rejected'),
  ]

  const redemptions = [
    [0, 'cafeteria', 1], [0, 'gift', 2], [3, 'book', 2], [4, 'cafeteria', 3], [7, 'cafeteria', 4],
  ].map(([employee, rewardId, month], index) => ({
    id: `redemption-${index + 1}`,
    employeeId: employees[employee].id,
    rewardId,
    points: rewards.find((reward) => reward.id === rewardId).cost,
    createdAt: demoDate(month, 7),
  }))

  const openingAwards = [450, 350, 200, 250, 150, 300, 400, 100, 175, 225].map((points, index) => ({
    id: `opening-${index + 1}`, employeeId: employees[index].id, points, type: 'manual',
    reason: 'Faculty development and academic service award', createdAt: demoDate(5, index),
  }))

  const transactions = [
    ...openingAwards,
    ...approved.map((item) => ({
      id: `award-${item.id}`, employeeId: item.recipientId, points: item.points, type: 'recognition',
      referenceId: item.id, reason: categoryById[item.categoryId].name, createdAt: item.reviewedAt,
    })),
    ...redemptions.map((item) => ({
      id: `debit-${item.id}`, employeeId: item.employeeId, points: -item.points, type: 'redemption',
      referenceId: item.id, reason: rewards.find((reward) => reward.id === item.rewardId).name, createdAt: item.createdAt,
    })),
  ]

  return syncEmployeeStats({ version: 1, employees, nominations, transactions, redemptions })
}
