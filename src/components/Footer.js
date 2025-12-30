import React from 'react'
import "./Footer.css"

export default function Footer() {
  return (
   <>
     <ul className='footer__container'>
      <li>
        <ul>
          <li><a href="http://www.netfllix.com">넷플릭스 소개</a></li>
          <li><a href="http://www.netfllix.com">개인정보</a></li>
          <li><a href="http://www.netfllix.com">투자 정보</a></li>
        </ul>
      </li>
      <li>
        <ul>
          <li><a href="http://www.netfllix.com">고객센터</a></li>
          <li><a href="http://www.netfllix.com">회사정보</a></li>
          <li><a href="http://www.netfllix.com">입사 정보</a></li>
        </ul>
      </li>
      <li>
        <ul>
          <li><a href="http://www.netfllix.com">미디어 센터</a></li>
          <li><a href="http://www.netfllix.com">문의하기</a></li>
          <li><a href="http://www.netfllix.com">속도테스트</a></li>
        </ul>
      </li>
      <li>
        <ul>
          <li><a href="http://www.netfllix.com">이용약관</a></li>
          <li><a href="http://www.netfllix.com">법적 고지</a></li>
          <li><a href="http://www.netfllix.com">오직 넷플릭스</a></li>
        </ul>
      </li>
    </ul>
    <strong>ⓒNetfllix Rights reserved.</strong>
   </>
  )
}

