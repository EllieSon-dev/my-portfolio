
document.addEventListener('DOMContentLoaded', () => {

    console.log('✅ JavaScript 정상 실행!');


    /* ==========================================
       1. 다크 모드
    ========================================== */

    const themeBtn = document.querySelector('#theme-toggle-btn');

    if (themeBtn) {

        themeBtn.addEventListener('click', () => {

            document.body.classList.toggle('dark-mode');

            themeBtn.textContent =
                document.body.classList.contains('dark-mode')
                ? '☀️ 라이트 모드'
                : '🌙 다크 모드';

        });

    }


    /* ==========================================
       2. 회원가입 유효성 검사
    ========================================== */

    const signupForm = document.querySelector('#signup-form');

    if (signupForm) {

        signupForm.addEventListener('submit', (event) => {

            event.preventDefault();

            const name = document.querySelector('#signup-name').value.trim();
            const password = document.querySelector('#signup-password').value;
            const passwordCheck = document.querySelector('#signup-password-check').value;

            if (name.length < 2) {
                alert('이름을 2글자 이상 입력해 주세요.');
                return;
            }

            if (password.length < 8) {
                alert('비밀번호는 8자 이상 입력해 주세요.');
                return;
            }

            if (password !== passwordCheck) {
                alert('비밀번호가 서로 일치하지 않습니다.');
                return;
            }

            console.log('========== 회원가입 데이터 ==========');
            console.log('이름:', name);
            console.log('회원가입 이메일:', document.querySelector('#signup-email').value.trim());
            console.log('====================================');

            alert(name + '님, 회원가입 입력이 완료되었습니다! 🎉');

            signupForm.reset();

        });

    }


    /* ==========================================
       3. 프로젝트 상세 팝업
    ========================================== */

    const detailButtons = document.querySelectorAll('.detail-btn');
    const modal = document.querySelector('#project-modal');
    const modalTitle = document.querySelector('#modal-title');
    const modalDescription = document.querySelector('#modal-description');
    const closeBtn = document.querySelector('#close-modal-btn');

    detailButtons.forEach((button) => {

        // 팝업 내부의 닫기 버튼은 제외
        if (button.id === 'close-modal-btn') return;

        button.addEventListener('click', () => {

            if (!modal || !modalTitle || !modalDescription) {
                console.error('❌ 팝업 요소를 찾을 수 없습니다.');
                return;
            }

            modalTitle.textContent = button.dataset.title || '프로젝트 상세';
            modalDescription.textContent = button.dataset.description || '프로젝트 설명이 없습니다.';

            modal.classList.remove('hidden');

            if (closeBtn) closeBtn.focus();

        });

    });


    // 닫기 버튼
    if (closeBtn && modal) {

        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });

    }


    // 팝업 바깥 클릭
    if (modal) {

        modal.addEventListener('click', (event) => {

            if (event.target === modal) {
                modal.classList.add('hidden');
            }

        });

    }


    // ESC 키
    document.addEventListener('keydown', (event) => {

        if (
            event.key === 'Escape' &&
            modal &&
            !modal.classList.contains('hidden')
        ) {
            modal.classList.add('hidden');
        }

    });


    /* ==========================================
       4. 문의하기 유효성 검사
    ========================================== */

    const contactForm = document.querySelector('#contact-form');

    const nameInput = document.querySelector('#visitor-name');
    const emailInput = document.querySelector('#visitor-email');
    const msgInput = document.querySelector('#visitor-msg');

    const nameError = document.querySelector('#name-error');
    const emailError = document.querySelector('#email-error');
    const msgError = document.querySelector('#msg-error');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (
        contactForm &&
        nameInput &&
        emailInput &&
        msgInput &&
        nameError &&
        emailError &&
        msgError
    ) {

        contactForm.addEventListener('submit', (event) => {

            event.preventDefault();

            // 이전 오류 메시지 초기화
            nameError.textContent = '';
            emailError.textContent = '';
            msgError.textContent = '';

            // 입력값 추출
            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const msgValue = msgInput.value.trim();

            let isValid = true;


            // ① 이름 검사
            if (nameValue.length < 2) {

                nameError.textContent =
                    nameValue === ''
                    ? '⚠️ 이름을 반드시 입력해 주세요.'
                    : '⚠️ 이름은 최소 2글자 이상 입력해 주세요.';

                isValid = false;

            }


            // ② 이메일 검사
            if (!emailRegex.test(emailValue)) {

                emailError.textContent =
                    emailValue === ''
                    ? '⚠️ 이메일 주소를 입력해 주세요.'
                    : '⚠️ 올바른 이메일 형식이 아닙니다.';

                isValid = false;

            }


            // ③ 문의 내용 검사
            if (msgValue.length < 10) {

                msgError.textContent =
                    msgValue === ''
                    ? '⚠️ 문의하실 내용을 입력해 주세요.'
                    : `⚠️ 문의 내용은 최소 10글자 이상 작성해 주세요. (현재 ${msgValue.length}자)`;

                isValid = false;

            }


            // 오류가 있으면 첫 번째 오류 입력창으로 이동
            if (!isValid) {

                if (nameValue.length < 2) {
                    nameInput.focus();
                } else if (!emailRegex.test(emailValue)) {
                    emailInput.focus();
                } else {
                    msgInput.focus();
                }

                console.log('❌ 문의하기 입력 검증 실패');

                return;

            }


            // 모든 검사 통과
            console.log('========== 📩 문의하기 입력 데이터 ==========');
            console.log('작성자 이름:', nameValue);
            console.log('이메일 주소:', emailValue);
            console.log('문의 내용:', msgValue);
            console.log('============================================');


            alert(
                `✅ 감사합니다, ${nameValue}님!\n입력하신 이메일(${emailValue})로 빠른 시일 내에 답변드리겠습니다.`
            );


            // 입력값 초기화
            contactForm.reset();

            nameError.textContent = '';
            emailError.textContent = '';
            msgError.textContent = '';

        });

    } else {

        console.error('❌ 문의하기 폼 또는 필수 입력 요소를 찾을 수 없습니다.');

    }

});
