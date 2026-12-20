export function review(controls) {
  return controls.flatMap(({id,label,role,action})=>{
    const issues=[];
    if(!label?.trim()) issues.push([id,'missing accessible name']);
    if(action && !role) issues.push([id,'missing action role']);
    return issues;
  });
}
