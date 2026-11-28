class Riddle {
    public title: string;
    public type: string;
    public question: string;
    public answer: string;
    public summary: string;
  
    constructor(title: string, type: string, question: string, answer: string, summary: string) {
      this.title = title;
      this.type = type;
      this.question = question;
      this.answer = answer;
      this.summary = summary;
    }
}

export const sampleRiddles: Riddle[] = [
    { 
        title: "What is it?", 
        type: "riddle",
        question: "what is naked in the winter and dressed at summer and keeps on repeating this pattern?",
        answer: "a tree",
        summary: "seasonal change"
    }
];

export default Riddle;