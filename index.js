// 1. 필수 모듈 불러오기
const express = require('express');
const http = require('http');
// const { Pool } = require('pg'); // PostgreSQL 연결용
require('dotenv').config();    // .env 파일 로드

const axios = require('axios');
const cron = require('node-cron'); // 스케줄러 추가

// 타임존이 고정된 전용 함수 정의
const timeSchedule = (time, code)=>{
    return cron.schedule(time, code, {timezone:'Asia/Seoul'});
};

timeSchedule('10 * * * *', ()=>{
    console.log('매 시간 10분 작업');
    fetchWeather();
});

const nowWeatherLink = process.env.NOW_WEATHER_LINK;

async function fetchWeather() {
    try{
        const weatherData = await axios.get(nowWeatherLink)
        console.log(weatherData.data);
    }catch (e){
        console.log("<Error> api error : ", e);
    }
}



// 2. 앱 및 서버 초기화
const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

// // 3. PostgreSQL 연결 설정 (Pool 방식)
// const pool = new Pool({
//     user:       process.env.DB_USER,
//     host:       process.env.DB_HOST,
//     database:   process.env.DB_DATABASE,
//     password:   process.env.DB_PASSWORD,
//     port:       process.env.DB_PORT,
// });

// // 4. DB 연결 테스트 (서버 시작 시 확인)
// pool.query('SELECT NOW()', (err, res) => {
//     if (err) {
//         console.error('<Error> DB 연결 실패 : ', err.stack);
//     } else {
//          console.log(res.rows[0].now, ': 서버 연결 성공');
//     }
// });


// 6. 서버 시작
server.listen(PORT, () => {
    console.log(`<${PORT}> Server is running `);
});


// 실시간 통신 부분

// 1. Socket.io 초기화 (CORS 설정 포함)
const { Server } = require('socket.io');
const io = new Server(server, {
    cors: {
        origin: "*", // 테스트를 위해 모든 접속 허용 (나중에 리액트 주소로 제한 예정)
        methods: ["GET", "POST"]
    }
});

// 2. 실시간 연결 이벤트 처리
io.on('connection', async (socket) => {
    console.log('    새 사용자가 연결되었습니다! ID : ', socket.id);


    // 사용자가 메시지를 보냈을 때 (클라이언트 -> 서버)
    socket.on('weather', async (data) => {


    });

    // 연결 해제 시
    socket.on('disconnect', () => {
        console.log('사용자가 나갔습니다.');
    });
});


