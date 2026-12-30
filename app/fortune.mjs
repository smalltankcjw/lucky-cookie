export function fortune(key){
 let seed=37
 for(const c of key) seed=(Math.imul(seed,31)+c.codePointAt(0))>>>0
 function pick(n){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return Math.floor(seed/4294967296*n)
 }
 return {
 message:['먼저 건넨 인사가 반가운 약속으로 이어져요.','잠시 산책을 나가 보세요. 걷다가 좋은 아이디어가 떠올라요.','미뤄 둔 일을 하나 끝내면 반가운 소식이 찾아와요.','평소와 다른 길에서 작은 즐거움을 발견해요.','친구에게 건넨 칭찬이 더 큰 응원으로 돌아와요.','오늘 끄적인 메모 한 줄이 멋진 계획의 시작이 돼요.','오랜만에 꺼낸 책에서 꼭 필요한 힌트를 찾아요.'][pick(7)],
 scores:[3+pick(3),2+pick(4),3+pick(3)],
 lucky:[1+pick(99),['민트색','하늘색','살구색','라벤더색','분홍색'][pick(5)],['떡볶이','김밥','파스타','초밥','피자','만두'][pick(6)]]
 }
}
