export class TipSet {
    public tipDict: { [key: string]: Tip };
    public summary: string;

    constructor(tipDict: { [key: string]: Tip }, summary: string) {
        this.tipDict = tipDict;
        this.summary = summary;
    }
}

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

export const sampleTipSet: TipSet = new TipSet({
    "health": new Tip("health", "Eat a balanced diet rich in fruits and vegetables to maintain good health.", "health diet nutrition"),
    "productivity": new Tip("productivity", "Use the Pomodoro technique to break work into intervals, traditionally 25 minutes in length, separated by short breaks.", "pomodoro productivity management"),
}, "health diet nutrition, pomodoro productivity management");

export default TipSet;