import './experience-entry.css';

const caseDialog=document.createElement('dialog');caseDialog.className='full-case-dialog';caseDialog.setAttribute('aria-labelledby','full-case-dialog-title');caseDialog.innerHTML='<header><div><span>DESIGN CASE STUDY</span><h2 id="full-case-dialog-title">精培学习中心 · 完整案例</h2></div><button aria-label="关闭完整案例">关闭 ×</button></header><iframe title="精培学习中心完整设计案例" loading="lazy"></iframe>';document.body.append(caseDialog);
const frame=caseDialog.querySelector('iframe');let returnFocus=null;
function closeCase(){caseDialog.close()}
caseDialog.querySelector('button').addEventListener('click',closeCase);
caseDialog.addEventListener('close',()=>{frame.removeAttribute('src');returnFocus?.focus({preventScroll:true})});
caseDialog.addEventListener('keydown',event=>event.stopPropagation());caseDialog.addEventListener('click',event=>{if(event.target===caseDialog)closeCase()});
frame.addEventListener('load',()=>{const doc=frame.contentDocument;if(!doc)return;doc.querySelectorAll('a[href="../../../"]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();closeCase()}));doc.addEventListener('keydown',event=>{if(event.key==='Escape'&&!doc.querySelector('dialog[open]')){event.preventDefault();closeCase()}})});
document.addEventListener('click',event=>{const entry=event.target.closest('.full-case-feature,.full-case-link');if(!entry)return;event.preventDefault();event.stopPropagation();returnFocus=entry;frame.src=entry.href;caseDialog.showModal()},true);
export function connectCaseLinks() {
  document.querySelectorAll('.full-case-feature,.full-case-link').forEach(entry=>{entry.setAttribute('aria-haspopup','dialog');entry.setAttribute('role','button');entry.addEventListener('keydown',event=>{if(event.key===' '){event.preventDefault();entry.click()}})});
}
