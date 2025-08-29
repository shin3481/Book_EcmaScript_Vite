import { stringUtils } from "../utils/helpers"
//destruc
const { isEmpty, safeTrim } = stringUtils;
// 유효성 검사 모듈 - 구조분해할당과 화살표 함수 사용

// 정규식 패턴들 - 각 필드의 유효한 형식을 정의
export const patterns = {
    // ISBN 패턴: 숫자 13자리 (예: 1234567891234)
    // ^ : 문자열 시작, \d{13} : 숫자 13개, $ : 문자열 끝
    isbn: /^\d{13}$/,
}

// 에러 메시지들을 타입별로 분류하여 관리
export const messages = {
    // 필수 입력 필드가 비어있을 때 표시할 메시지들
    required: {
        title: '제목을 입력해주세요.',
        author: '저자를 입력해주세요.',
        isbn: 'Isbn를 입력해주세요.',
        price: '가격을 입력해주세요.',
        publishDate: '출판일을 입력해주세요.',
        description: 'description을 입력해주세요.',
        language: '언어를 입력해주세요.',
        pageCount: '페이지수를 입력해주세요.',
        publisher: '발행자를 입력해주세요.',
        coverImageUrl: 'coverImageUrl를 입력해주세요.',
        edition: 'edition을 입력해주세요.',
    },

    // 입력 형식이 올바르지 않을 때 표시할 메시지들
    format: {
        isbn: 'Isbn은 숫자(13자리)로 입력해주세요. 예: 1234567891234',
    }
}

// 개별 필드별 검증 함수들을 담은 객체 (화살표 함수 사용)
const validators = {
    // 이름 필드 검증 함수
    title: (title) => {
        // 1단계: 필수 입력 확인 - 값이 없거나 공백만 있는 경우
        // !name : null, undefined, 빈 문자열을 체크
        // name.trim().length === 0 : 공백만 있는 문자열을 체크
        if (isEmpty(title)) {
            return {
                isValid: false,                    // 검증 실패
                message: messages.required.title,   // 에러 메시지
                field: 'title'                      // 문제가 발생한 필드명
            }
        }

        // 2단계: 최소 길이 확인 - 이름은 최소 2글자 이상이어야 함
        if (safeTrim(title).length < 1) {
            return {
                isValid: false,
                message: '제목은 최소 1글자 이상이어야 합니다.',
                field: 'title'
            }
        }

        // 3단계: 모든 검증 통과
        return { isValid: true }
    },
    author: (author) => {
        // 1단계: 필수 입력 확인 - 값이 없거나 공백만 있는 경우
        // !name : null, undefined, 빈 문자열을 체크
        // name.trim().length === 0 : 공백만 있는 문자열을 체크
        if (isEmpty(author)) {
            return {
                isValid: false,                    // 검증 실패
                message: messages.required.author,   // 에러 메시지
                field: 'author'                      // 문제가 발생한 필드명
            }
        }

        // 2단계: 최소 길이 확인 - 이름은 최소 2글자 이상이어야 함
        if (safeTrim(author).length < 1) {
            return {
                isValid: false,
                message: '저자는 최소 1글자 이상이어야 합니다.',
                field: 'author'
            }
        }

        // 3단계: 모든 검증 통과
        return { isValid: true }
    },
    // isbn 필드 검증 함수
    isbn: (isbn) => {
        // 1단계: 필수 입력 확인
        if (isEmpty(isbn)) {
            return {
                isValid: false,
                message: messages.required.isbn,
                field: 'isbn'
            }
        }

        // 2단계: 정규식 패턴 매칭 확인
        // patterns.studentNumber.test() : 정규식이 문자열과 매치되는지 확인 (true/false 반환)
        // .trim() : 앞뒤 공백 제거 후 검사
        if (!patterns.isbn.test(safeTrim(isbn))) {
            return {
                isValid: false,
                message: messages.format.isbn,
                field: 'isbn'
            }
        }

        // 3단계: 모든 검증 통과
        return { isValid: true }
    },
    price: (price) => {
        if (isEmpty(price)) {
            return {
                isValid: false,
                message: messages.required.price,
                field: 'price'
            }
        }
        if (!/^\d+(\.\d+)?$/.test(safeTrim(price))) {
            return {
                isValid: false,
                message: '가격은 숫자만 입력해주세요.',
                field: 'price'
            }
        }
        if (parseFloat(price) <= 0) {
            return {
                isValid: false,
                message: '가격은 0보다 커야 합니다.',
                field: 'price'
            }
        }
        return { isValid: true }
    },
    publishDate: (publishDate) => {
        // 1단계: 필수 입력 확인
        if (isEmpty(publishDate)) {
            return {
                isValid: false,
                message: messages.required.publishDate,
                field: 'publishDate'
            }
        }

        // 2단계: YYYY-MM-DD 형식 확인
        const datePattern = /^\d{4}-\d{2}-\d{2}$/
        if (!datePattern.test(safeTrim(publishDate))) {
            return {
                isValid: false,
                message: '출판일은 YYYY-MM-DD 형식으로 입력해주세요. 예: 2008-08-01',
                field: 'publishDate'
            }
        }

        // 3단계: 실제로 유효한 날짜인지 체크
        const date = new Date(publishDate)
        if (isNaN(date.getTime())) {
            return {
                isValid: false,
                message: '올바른 날짜를 입력해주세요.',
                field: 'publishDate'
            }
        }

        // 4단계: 모든 검증 통과
        return { isValid: true }
    },
    // 설명 검증
    description: (description) => {
        if (isEmpty(description)) {
            return { isValid: false, message: messages.required.description, field: 'description' }
        }
        if (safeTrim(description).length < 10) {
            return { isValid: false, message: '설명은 최소 10글자 이상이어야 합니다.', field: 'description' }
        }
        return { isValid: true }
    },

    // 언어 검증 (영문만 허용, 예: "Korean", "English")
    language: (language) => {
        if (isEmpty(language)) {
            return { isValid: false, message: messages.required.language, field: 'language' }
        }
        if (!/^[A-Za-z]+$/.test(safeTrim(language))) {
            return { isValid: false, message: '언어는 영문으로만 입력해주세요. 예: English, Korean', field: 'language' }
        }
        return { isValid: true }
    },

    // 페이지 수 검증 (양의 정수)
    pageCount: (pageCount) => {
        if (isEmpty(pageCount)) {
            return { isValid: false, message: messages.required.pageCount, field: 'pageCount' }
        }
        if (!/^\d+$/.test(safeTrim(pageCount)) || parseInt(pageCount, 10) <= 0) {
            return { isValid: false, message: '페이지 수는 1 이상의 숫자로 입력해주세요.', field: 'pageCount' }
        }
        return { isValid: true }
    },

    // 출판사 검증
    publisher: (publisher) => {
        if (isEmpty(publisher)) {
            return { isValid: false, message: messages.required.publisher, field: 'publisher' }
        }
        if (safeTrim(publisher).length < 2) {
            return { isValid: false, message: '출판사는 최소 2글자 이상이어야 합니다.', field: 'publisher' }
        }
        return { isValid: true }
    },

    // 표지 이미지 URL 검증
    coverImageUrl: (coverImageUrl) => {
        if (isEmpty(coverImageUrl)) {
            return { isValid: false, message: messages.required.coverImageUrl, field: 'coverImageUrl' }
        }
        const urlPattern = /^(http|https):\/\/[^\s]+$/
        if (!urlPattern.test(safeTrim(coverImageUrl))) {
            return { isValid: false, message: '유효한 URL 형식으로 입력해주세요.', field: 'coverImageUrl' }
        }
        return { isValid: true }
    },

    // 판(Edition) 검증 (1st, 2nd, 3rd, 4th... 형식)
    edition: (edition) => {
        if (isEmpty(edition)) {
            return { isValid: false, message: messages.required.edition, field: 'edition' }
        }

        // 정규식: 1st, 2nd, 3rd, 4th, 11th, 21st 등 허용
        const editionPattern = /^(?:\d+)(st|nd|rd|th)$/

        if (!editionPattern.test(safeTrim(edition))) {
            return {
                isValid: false,
                message: '판(edition)은 "1st", "2nd", "3rd", "4th" 형식으로 입력해주세요.',
                field: 'edition'
            }
        }

        return { isValid: true }
    }

}

// 메인 검증 함수 - 학생 객체 전체를 검증 (구조분해할당 사용)
export const validateBook = (book) => {
    // 1단계: 입력 데이터 자체가 존재하는지 확인
    if (!book) {
        return { isValid: false, message: '도서 데이터가 필요합니다.' }
    }

    // 2단계: 구조분해할당으로 필요한 데이터 추출
    // student 객체에서 name, studentNumber, detailRequest 속성을 추출
    const { title, author, isbn, price, publishDate, detailRequest } = book

    // 3단계: 기본 필드들 순차적 검증 (name, studentNumber)

    // 제목 검증
    const titleResult = validators.title(title)
    if (!titleResult.isValid) {
        return titleResult  // 검증 실패 시 즉시 결과 반환 (Early Return 패턴)
    }

    // 학번 검증
    const authorResult = validators.author(author)
    if (!authorResult.isValid) {
        return authorResult  // 검증 실패 시 즉시 결과 반환
    }

    // isbn 검증
    const isbnResult = validators.isbn(isbn)
    if (!isbnResult.isValid) {
        return isbnResult  // 검증 실패 시 즉시 결과 반환
    }
    // price 검증
    const priceResult = validators.price(price)
    if (!priceResult.isValid) {
        return priceResult  // 검증 실패 시 즉시 결과 반환
    }
    // isbn 검증
    const publishDateResult = validators.publishDate(publishDate)
    if (!publishDateResult.isValid) {
        return publishDateResult  // 검증 실패 시 즉시 결과 반환
    }

    // 4단계: 상세 정보(detailRequest)가 있는 경우에만 세부 검증 수행
    if (detailRequest) {
        // 구조분해할당으로 상세 정보에서 필요한 필드들 추출
        const { description, language, pageCount, publisher, coverImageUrl, edition } = detailRequest

        // 주소 검증
        const descriptionResult = validators.description(description)
        if (!descriptionResult.isValid) {
            return descriptionResult  // 검증 실패 시 즉시 결과 반환
        }

        // 전화번호 검증
        const languageResult = validators.language(language)
        if (!languageResult.isValid) {
            return languageResult  // 검증 실패 시 즉시 결과 반환
        }

        // 이메일 검증
        const pageCountResult = validators.pageCount(pageCount)
        if (!pageCountResult.isValid) {
            return pageCountResult  // 검증 실패 시 즉시 결과 반환
        }

        const publisherResult = validators.publisher(publisher)
        if (!publisherResult.isValid) {
            return publisherResult  // 검증 실패 시 즉시 결과 반환
        }

        const coverImageUrlResult = validators.coverImageUrl(coverImageUrl)
        if (!coverImageUrlResult.isValid) {
            return coverImageUrlResult  // 검증 실패 시 즉시 결과 반환
        }

        const editionResult = validators.edition(edition)
        if (!editionResult.isValid) {
            return editionResult  // 검증 실패 시 즉시 결과 반환
        }
    }

    // 5단계: 모든 검증을 통과한 경우
    return { isValid: true }
}

// 실시간 검증 함수 - 사용자가 입력하는 중에 개별 필드를 검증할 때 사용
export const validateField = (fieldName, value) => {
    // 1단계: 해당 필드명에 대응하는 검증 함수가 있는지 확인
    // validators 객체에서 fieldName에 해당하는 함수를 찾음
    const validator = validators[fieldName]

    // 2단계: 검증 함수가 없는 경우 (잘못된 필드명)
    if (!validator) {
        return {
            isValid: true,  // 알 수 없는 필드는 일단 통과로 처리
            message: '알 수 없는 필드입니다.'
        }
    }

    // 3단계: 해당 검증 함수 실행하여 결과 반환
    return validator(value)
}

/*
사용 예시:

// 전체 학생 데이터 검증
const studentData = {
    name: '홍길동',
    studentNumber: 'S12345',
    detailRequest: {
        address: '서울시 강남구',
        phoneNumber: '010-1234-5678',
        email: 'hong@example.com'
    }
}

const result = validateStudent(studentData)
if (!result.isValid) {
    console.log(`검증 실패: ${result.message}`)
    console.log(`문제 필드: ${result.field}`)
}

// 개별 필드 검증 (실시간 검증용)
const emailResult = validateField('email', 'invalid-email')
if (!emailResult.isValid) {
    console.log(`이메일 오류: ${emailResult.message}`)
}
*/