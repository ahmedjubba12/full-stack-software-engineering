
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ahmed Nasir Ramazani",
  location: "Dadaab, Garissa, Kenya",
  goals: [
    "become a skilled full-stack software engineer",
    "build useful software that solves real-world problems",
    "improve my TypeScript and problem-solving skills"
  ],
  githubUrl: "https://github.com/ahmedjubba12"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am based in ${member.location}, and my goals are to ${member.goals.join(", to ")}.`;
}

console.log(introduce(member));
