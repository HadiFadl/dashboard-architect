export const missionTitles=["Meet your data","Can you trust your data?","Who needs this dashboard?","Discover the story","What really matters?","Choose your visuals","Become the architect","Make it interactive","Bring it to life","Is your dashboard effective?"];
export const questions=[
["Where did your data come from?","What does one row represent?","What do the columns mean?","What is still unclear?"],
["What quality issues have you noticed?","Which rules should the data follow?","How will you prepare the data?","What limitations will remain?"],
["Who will use your dashboard?","What decision should it support?","What questions must it answer?","How will you know it is useful?"],
["What patterns do you expect?","How will you investigate them?","What did you actually discover?","What could affect your interpretation?"],
["Which metrics matter most?","How will you calculate them?","What targets or benchmarks exist?","How will you verify the calculations?"],
["Which charts answer your questions?","How will you encode the data?","Why are these charts appropriate?","What could mislead the reader?"],
["What should appear first?","How should your dashboard look?","How should a reader explore it?","Describe your dashboard wireframe."],
["Which filters are needed?","How should views work together?","What happens in unusual situations?","How will you test the interactions?"],
["Where will you build the dashboard?","What constraints should you consider?","What will you deliver?","What did you build or change?"],
["Are the numbers correct?","Can your audience use the dashboard?","What should be improved?","What have you learned?"]];
export function plan(i,s){return ["intro",...(i===0?["source","name"]:[]),...(i===8?["platform"]:[]),...s.fields.map((_,j)=>"field:"+j),"quiz",...(i===5?["chart"]:[]),...(i===0?["mode"]:[]),"prompt","review","verify","summary"];}
export function firstIncomplete(p){const i=p.steps.findIndex(s=>!s.complete);return i===-1?p.steps.length:i;}
export function canVisit(p,i){return Number.isInteger(i)&&i>=0&&i<p.steps.length&&i<=firstIncomplete(p);}
export function invalidate(p,i){for(let j=i;j<p.steps.length;j++){if(p.steps[j].complete){p.steps[j].complete=false;p.steps[j].checks=[];}}}
export function ready(p,stages,i){const v=p.steps[i],s=stages[i];return v.decision.trim().length>0&&v.quiz===s.quiz[2]&&s.checks.every((_,j)=>v.checks[j]===true);}
export function gate(type,p,stages,i,chart){const v=p.steps[i],s=stages[i];if(type==="source")return p.dataset.method==="manual"||!!p.dataset.profile;if(type==="quiz")return v.quiz===s.quiz[2];if(type==="chart")return chart===0;if(type==="review")return !!v.decision.trim();if(type==="verify")return ready(p,stages,i);return true;}
