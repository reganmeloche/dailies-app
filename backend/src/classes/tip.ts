export class Tip {
    public theme: string
    public text: string;
    public summary: string;

    constructor(theme:string, text: string, summary: string) {
        this.theme = theme;
        this.text = text;
        this.summary = summary;
    }
}

export const sampleTip: Tip = new Tip("health", "Eat a balanced diet rich in fruits and vegetables to maintain good health.", "health diet nutrition");

// remove?
export const sampleTipString: string = `
{
    "tips": [
        {
            "theme": "health",
            "text": "Eat a balanced diet rich in fruits and vegetables to maintain good health."
        },
        {
            "theme": "tech",
            "text": "Regularly update your software to protect against security vulnerabilities."
        },
        {
            "theme": "random",
            "text": "Take short breaks during work to improve focus and productivity."
        }
    ]
}
`;

export default Tip;