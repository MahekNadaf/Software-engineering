const skills: string[] = ["HTML", "CSS", "Javascript", "Typescript"];
console.log(skills[0], skills[1]);
for (const skill of skills) {
  console.log(skill);
}

const marks: number[] = [80, 90, 70];
console.log(marks[2]);

function totalMarks(marks: number[]): number {
  let total = 0;
  for (const mark of marks) {
    total = total + mark;
  }
  return total;
}
console.log(totalMarks([80, 90, 70]));

function average(marks: number[]): number {
  let total = 0;
  for (const mark of marks) {
    total = total + mark;
  }
  return total / marks.length;
}
console.log(average([80, 90, 70]));
