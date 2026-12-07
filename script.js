document.addEventListener('DOMContentLoaded', () => {
  const profileCard = document.getElementById('profileCard');
  const followBtn = document.getElementById('followBtn');
  const contactBtn = document.getElementById('contactBtn');

  // 1. 팔로우 버튼 토글 기능
  let isFollowing = false;

  followBtn.addEventListener('click', () => {
    isFollowing = !isFollowing;
    
    if (isFollowing) {
      followBtn.textContent = '팔로잉';
      followBtn.classList.add('following');
    } else {
      followBtn.textContent = '팔로우';
      followBtn.classList.remove('following');
    }
  });

  // 2. 연락하기 버튼 클립보드 이메일 복사 기능
  contactBtn.addEventListener('click', () => {
    const email = 'example@domain.com';
    navigator.clipboard.writeText(email).then(() => {
      const originalText = contactBtn.textContent;
      contactBtn.textContent = '이메일 복사됨!';
      contactBtn.style.backgroundColor = '#10b981';
      contactBtn.style.color = '#ffffff';

      setTimeout(() => {
        contactBtn.textContent = originalText;
        contactBtn.style.backgroundColor = '';
        contactBtn.style.color = '';
      }, 2000);
    }).catch(err => {
      alert('이메일: ' + email);
    });
  });

  // 3. 데스크톱 3D Tilt 효과 (모바일 제외)
  if (window.matchMedia('(min-width: 768px)').matches) {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // 화면 중앙 기준 좌표 계산 (-1 ~ 1)
      const x = (clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (clientY - innerHeight / 2) / (innerHeight / 2);

      // 카드 회전 각도 적용
      profileCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    // 마우스가 화면을 벗어나면 원래대로 정렬
    document.addEventListener('mouseleave', () => {
      profileCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }
});