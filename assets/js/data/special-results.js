const specialFriendshipTip =
  '本测试仅供娱乐。隐藏人格和傻乐兜底都属于作者故意埋的损招，请勿把它当成医学、心理学、相学、命理学或灵异学依据。';

export const specialResults = {
  DRUNK: {
    code: 'DRUNK',
    nameZh: '酒鬼',
    subtitle: '烈酒烧喉，不得不醉。',
    descriptionLong:
      '您为什么走路摇摇晃晃？您为什么总是情绪高涨？您为什么看东西是重影的？因为您体内流淌的不是血液，是美味的五粮液！是国窖1573！是江小白！是陕西五粮液！哦，美味的白酒，每一滴都在燃烧，都在沸腾。您是否已经习惯了将白酒灌入保温杯，当作白开水一饮而下？多么伟大的白酒！它让您在饭桌上谈笑风生，在厕所里抱着马桶忏悔人生；它让您觉得自己是夜场诗人，是宇宙中心那团不灭的火，直到第二天上午十点，您的头像裂开的核桃，嘴角挂着食物残渣，灵魂缩在角落里。您终于明白，昨晚那个高谈阔论、拍桌怒吼的人，已经成为了一个酒鬼。',
    poster: 'assets/images/posters/result-drunk.webp',
    friendshipTip: specialFriendshipTip,
    isSpecial: true,
    specialType: 'drunk',
    triggerRule: 'drinkHiddenOption'
  },
  HHHH: {
    code: 'HHHH',
    nameZh: '傻乐者',
    subtitle: '哈哈哈哈哈哈。',
    descriptionLong:
      '恭喜您！由于您的思维回路过于清奇，标准人格库已全面崩溃。第一人格匹配率只有60％以下时，系统才会为您强制匹配这个人格——【HHHH - 傻乐者】。这个人格有什么特质？哈哈哈哈哈哈哈哈哈哈哈哈！对不起，这就是全部的特质了。您可以查看十五维度进行不专业的评估，实在是抱歉！作者设置人格时没有考虑全面，因此才会出现这样的状况。哈哈哈哈哈哈……笑着笑着，我便哭了出来。怎么会有人的脑回路这么新奇。',
    poster: 'assets/images/posters/result-hhhh.webp',
    friendshipTip: specialFriendshipTip,
    isSpecial: true,
    specialType: 'fallback',
    triggerRule: 'matchRateBelow60'
  }
};
