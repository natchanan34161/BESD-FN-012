const chai = require('chai')
const chaiHttp = require('chai-http')
const server = require('../index')
const should = chai.should()

chai.use(chaiHttp);

describe('User Integration Tests', () => {

    // IT-1: ดึงข้อมูลผู้ใช้ทั้งหมด
    describe('IT-1: GET /user', () => {
        it('ควรคืนค่า Status 200 และข้อมูลต้องไม่มี userPassword', (done) => {
            chai.request(server)
                .get('/user')
                .end((err, res) => {
                    res.should.have.status(200)
                    res.body.should.be.a('array')
                    if (res.body.length > 0) {
                        res.body[0].should.not.have.property('userPassword')
                    }
                    done()
                })
        })
    })

    // IT-2: เพิ่มผู้ใช้ใหม่สำเร็จ
    describe('IT-2: POST /user/signup (Success)', () => {
        it('ควรคืนค่า Status 201 และ message: Insert OK', (done) => {
            const user = {
                userEmail: "new_student@ncu.ac.th", // เปลี่ยน email ทุกครั้งที่เทสใหม่
                userPassword: "pass123",
                userFirstName: "Test",
                userLastName: "Success",
                userTel: "0812345678",
                dateOfBirth: "2000-01-01"
            }
            chai.request(server)
                .post('/user/signup')
                .send(user)
                .end((err, res) => {
                    res.should.have.status(201);
                    res.body.should.have.property('msg').eql('Insert OK')
                    done()
                })
        })
    })

    // IT-3: เพิ่มผู้ใช้ล้มเหลว (Email ซ้ำ)
    describe('IT-3: POST /user/signup (Duplicate Email)', () => {
        it('ควรคืนค่า Status 500 หรือ 409 เมื่อ Email ซ้ำ', (done) => {
            const duplicateUser = {
                userEmail: "daranporn@gmail.com",
                userPassword: "password",
                userFirstName: "Daran",
                userLastName: "Porn",
                userTel: "0888888888",
                dateOfBirth: "1995-01-01"
            };
            chai.request(server)
                .post('/user/signup')
                .send(duplicateUser)
                .end((err, res) => {
                    res.should.have.status(500)
                    done();
                })
        })
    })

    // IT-4: เพิ่มผู้ใช้ล้มเหลว (ข้อมูลไม่ครบ)
    describe('IT-4: POST /user/signup (Incomplete Data)', () => {
        it('ควรคืนค่า Status 400 เมื่อไม่ส่งรหัสผ่าน', (done) => {
            const incompleteUser = {
                userEmail: "no_pass@ncu.ac.th"
            };
            chai.request(server)
                .post('/user/signup')
                .send(incompleteUser)
                .end((err, res) => {
                    res.should.have.status(400)
                    done()
                })
        })
    })
})