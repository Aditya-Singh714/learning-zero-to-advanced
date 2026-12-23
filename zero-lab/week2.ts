function weekFormat(week: number, focus: string): string {
    return `Week ${week}: ${focus}`;
}

function isLongFocus(focus: string, min: number): boolean {
    return focus.length > min;
}

const focuses: string[] = ["TypeScript", "JavaScript", "React"];
let week: number = 1;

for (const focus of focuses) {
    console.log(weekFormat(week, focus));
    console.log(`Is "${focus}" a long focus?`, isLongFocus(focus, 8));
    week++;
}

// console.log(weekFormat("2", "TS"));