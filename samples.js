/* The complete, fixed, fictional 20-student dataset. Final scores are synthetic target labels. */
(function(root){
 const entries=[
 ['Meera Patel','Girl',30,2,28,34,1,27,'Train'],
 ['Aarav Shah','Boy',43,4,32,43,2,37,'Train'],
 ['Riya Desai','Girl',55,7,39,46,2,46,'Test'],
 ['Dhruv Parmar','Boy',50,6,47,55,3,46,'Train'],
 ['Kavya Mehta','Girl',73,10,42,43,5,51,'Train'],
 ['Vivaan Joshi','Boy',47,14,62,55,2,56,'Train'],
 ['Anaya Trivedi','Girl',67,7,48,83,6,60,'Train'],
 ['Ishaan Solanki','Boy',70,12,61,63,5,62,'Test'],
 ['Diya Bhatt','Girl',75,19,57,50,8,65,'Train'],
 ['Dev Patel','Boy',58,7,78,82,4,69,'Train'],
 ['Myra Shah','Girl',87,18,69,60,3,70,'Train'],
 ['Krish Desai','Boy',61,20,62,89,9,75,'Train'],
 ['Aditi Rana','Girl',80,17,74,79,7,78,'Test'],
 ['Yash Mehta','Boy',83,13,82,81,10,80,'Train'],
 ['Nisha Joshi','Girl',86,28,72,83,6,85,'Train'],
 ['Arjun Parmar','Boy',88,21,83,86,9,87,'Train'],
 ['Kiara Dave','Girl',78,26,89,91,12,91,'Train'],
 ['Rohan Trivedi','Boy',92,25,89,91,11,94,'Test'],
 ['Isha Vyas','Girl',94,22,95,87,10,95,'Train'],
 ['Ved Shah','Boy',95,26,91,93,11,98,'Train']
 ];
 const profiles=entries.map(([name,gender,attendance,study,previous,assignments,practice,final,split],i)=>({id:'STU-'+String(i+1).padStart(2,'0'),name,gender,attendance,study,previous,assignments,practice,final,split}));
 function predictions(model){return profiles.map(p=>({...p,score:model.predict(p)})).sort((a,b)=>a.score-b.score||a.id.localeCompare(b.id));}
 root.GradeLensSamples={profiles,predictions};
 if(typeof module!=='undefined')module.exports=root.GradeLensSamples;
})(typeof window!=='undefined'?window:globalThis);
