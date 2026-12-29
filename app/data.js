export const subjects=[
 ['EITK','Essence of Indian Traditional Knowledge','2027-01-06','Regular',5],['Python','Python Programming','2027-01-07','COP',8],['DBMS','Database Management System','2027-01-08','Regular',12],['MLT','Machine Learning Techniques','2027-01-11','Regular',18,true],['Maths IV','Mathematics IV','2027-01-12','COP',20,true],['WT','Web Technology','2027-01-13','Regular',9],['DS','Data Structure','2027-01-15','COP',10],['DAA','Design and Analysis of Algorithm','2027-01-16','Regular',11],['COA','Computer Organization and Architecture','2027-01-20','COP',18,true],['OOSD','Object Oriented System Design with C++','2027-01-21','Regular',9]];
// [subject, unit numbers (empty for review), description, estimated hours]
export const plan=[
 ['2026-12-30', [['Maths IV',[1,2],'Units 1–2',3],['MLT',[1],'Unit 1',2],['Python',[1,2],'Units 1–2',2],['EITK',[1,2],'Units 1–2',1]]],
 ['2026-12-31', [['Maths IV',[3],'Unit 3',2.5],['MLT',[2],'Unit 2',2],['DBMS',[1,2],'Units 1–2',2.5],['Python',[3],'Unit 3',1]]],
 ['2027-01-01', [['Maths IV',[4,5],'Units 4–5',3.5],['MLT',[3],'Unit 3',2],['Python',[4,5],'Units 4–5',2],['EITK',[3],'Unit 3',1]]],
 ['2027-01-02', [['COA',[1,2],'Units 1–2',3],['DBMS',[3,4],'Units 3–4',3],['MLT',[4],'Unit 4',2],['EITK',[4],'Unit 4',1]]],
 ['2027-01-03', [['MLT',[5],'Unit 5',2],['COA',[3],'Unit 3',2],['DBMS',[5],'Unit 5',2],['Maths IV',[],'Numericals and PYQs',2.5]]],
 ['2027-01-04', [['COA',[4,5],'Units 4–5',3],['Python',[],'PYQs and programs',2],['EITK',[5],'Unit 5',1],['MLT',[],'Units 1–3 revision',2]]],
 ['2027-01-05', [['EITK',[],'Full revision',2],['Python',[],'Full revision',1.5],['DBMS',[],'PYQs and revision',2.5],['Maths IV',[],'Practice',3]]],
 ['2027-01-06', [['Python',[],'Full revision',2.5],['DBMS',[],'PYQs',2]]],
 ['2027-01-07', [['Python',[],'Morning quick revision',2],['DBMS',[],'Evening revision',2.5]]],
 ['2027-01-08', [['MLT',[],'Units 1–3 revision',3],['Maths IV',[],'Numericals',2]]],
 ['2027-01-09', [['MLT',[],'Units 4–5 revision',4],['Maths IV',[],'Practice',3],['WT',[1,2],'Units 1–2',2]]],
 ['2027-01-10', [['MLT',[],'Full revision',5],['Maths IV',[],'PYQs',2],['WT',[3],'Unit 3',2]]],
 ['2027-01-11', [['Maths IV',[],'Full revision',5],['WT',[4],'Unit 4',1]]],
 ['2027-01-12', [['Maths IV',[],'Morning practice',2],['WT',[5],'Evening unit 5 + revision',3]]],
 ['2027-01-13', [['DS',[1,2,3],'Units 1–3',3],['DAA',[1,2],'Units 1–2',2.5]]],
 ['2027-01-14', [['DS',[4,5],'Units 4–5 + PYQs',5],['DAA',[3,4],'Units 3–4',3]]],
 ['2027-01-15', [['DS',[],'Morning revision',2],['DAA',[5],'Evening unit 5 + revision',3]]],
 ['2027-01-16', [['COA',[],'Units 1–2 revision + numericals',4]]],
 ['2027-01-17', [['COA',[],'Units 3–4 revision',5],['OOSD',[1,2],'Units 1–2',3]]],
 ['2027-01-18', [['COA',[],'Unit 5 + PYQs',5],['OOSD',[3,4],'Units 3–4',3]]],
 ['2027-01-19', [['COA',[],'Full revision',5],['OOSD',[5],'Unit 5 + PYQs',3]]],
 ['2027-01-20', [['COA',[],'Morning revision',2],['OOSD',[],'Evening full revision',3]]],
 ['2027-01-21', [['OOSD',[],'Morning quick revision',1]]]
];
export const taskId=(date,i)=>`${date}:${i}`;
export const unitId=(subject,n)=>`${subject}:${n}`;
