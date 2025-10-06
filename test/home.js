const { Builder, By, until } = require('selenium-webdriver');
const { ServiceBuilder } = require('selenium-webdriver/chrome'); 
const { Options } = require('selenium-webdriver/chrome'); 
const assert = require('assert'); 

const BASE_URL = 'https://iconnet.web.id/';
const EXPECTED_ALT_TEXT = 'pasang iconnet'; 
const LOCATOR_LOGO = By.id('image-13-225');
const LOCATOR_JABODETABEK = By.xpath('//a[contains(text(), "Area Jabodetabek")]');
const LOCATOR_PAKET_ICONNET = By.xpath('//a[contains(text(),"Paket Iconnet")]');
const LOCATOR_JAWA_BALI = By.xpath('//div[contains(text(), "Jawa & Bali")]');
const LOCATOR_SUMATERA_KALIMANTAN = By.xpath('//div[contains(text(), "Sumatera & Kalimantan")]');
const LOCATOR_INDONESIA_TIMUR = By.xpath('//div[contains(text(), "Indonesia Timur")]');

const LOCATOR_FAQ_Q1 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Layanan apakah yang disediakan")]');
const LOCATOR_FAQ_Q2 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Paket layanan apa sajakah yang disediakan oleh ICONNET?")]');
const LOCATOR_FAQ_Q3 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Apa keunggulan dari produk ICONNET?")]');
const LOCATOR_FAQ_Q4 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Bagaimana cara mendaftar layanan ICONNET?")]');
const LOCATOR_FAQ_Q5 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Data apa saja yang diperlukan untuk mendaftar layanan ICONNET?")]');
const LOCATOR_FAQ_Q6 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Bagaimana cara melakukan pembayaran tagihan bulanan layanan ICONNET?")]');
const LOCATOR_FAQ_Q7 = By.xpath('//div[contains(@class, "oxel_accordion__row__label") and contains(normalize-space(), "Kapan batas waktu pembayaran tagihan ICONNET?")]');

const CHROME_DRIVER_PATH = 'C:/Users/deast/Work/deastyjesica/iconnet_deasty_se/chromedriver.exe';

describe('ICONNET Website', function() {
    let driver;

    before(async function() {

        let service = new ServiceBuilder(CHROME_DRIVER_PATH);
        
        let options = new Options();
        options.addArguments('--disable-dev-shm-usage');
        options.addArguments('--no-sandbox'); 
        
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeService(service) 
            .setChromeOptions(options) 
            .build();
            
        await driver.manage().window().maximize();
    });

    it('Berhasil masuk ke homepage', async function() {
        await driver.get(BASE_URL);
        const logoElement = await driver.findElement(LOCATOR_LOGO);
        const actualAltText = await logoElement.getAttribute('alt');
        assert.equal(actualAltText, EXPECTED_ALT_TEXT); 
        await driver.sleep(5000);
    });

    it('User masuk ke Area Jabodetabek page', async function() {
        await driver.get(BASE_URL);
        await driver.wait(until.elementLocated(LOCATOR_JABODETABEK), 15000).click();
        await driver.sleep(5000);
        await driver.executeScript('window.scrollTo(0, document.body.scrollHeight);');
        await driver.sleep(3000);
    });

    it('User masuk ke Paket Iconnet page', async function() {
        await driver.get(BASE_URL);
        await driver.wait(until.elementLocated(LOCATOR_PAKET_ICONNET), 15000).click();
        //await driver.executeScript('window.scrollTo(0, document.body.scrollHeight);');
        await driver.sleep(3000);

        //Jawa & Bali
        const jawaBaliElement = await driver.wait(until.elementLocated(LOCATOR_JAWA_BALI), 15000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", jawaBaliElement);
        await driver.executeScript("arguments[0].click();", jawaBaliElement);
        await driver.sleep(3000);

        //Sumatera & Kalimantan
        const smtKlmtnElement = await driver.wait(until.elementLocated(LOCATOR_SUMATERA_KALIMANTAN), 15000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", smtKlmtnElement);
        await driver.executeScript("arguments[0].click();", smtKlmtnElement);
        await driver.sleep(3000);

        //Indonesia Timur
        const IndonesiatimurElement = await driver.wait(until.elementLocated(LOCATOR_INDONESIA_TIMUR), 15000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", IndonesiatimurElement);
        await driver.executeScript("arguments[0].click();", IndonesiatimurElement);
        await driver.sleep(3000);
    });

    it('User Read FAQ: User dapat klik pertanyaan dan menampilkan jawaban', async function() {
        this.timeout(30000);
        await driver.get(BASE_URL);
        await driver.executeScript('window.scrollTo(0, 1500)'); 

        //faq1
        const q1Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q1), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q1Element);
        await driver.executeScript("arguments[0].click();", q1Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q1Element); 
        await driver.sleep(1000);

        //faq 2
        const q2Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q2), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q2Element);
        await driver.executeScript("arguments[0].click();", q2Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q2Element); 
        await driver.sleep(1000);

        //faq 3
        const q3Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q3), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q3Element);
        await driver.executeScript("arguments[0].click();", q3Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q3Element); 
        await driver.sleep(1000);

        //faq 4
        const q4Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q4), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q4Element);
        await driver.executeScript("arguments[0].click();", q4Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q4Element); 
        await driver.sleep(1000);

        //faq 5
        const q5Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q5), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q5Element);
        await driver.executeScript("arguments[0].click();", q5Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q1Element); 
        await driver.sleep(1000);

        //faq 6
        const q6Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q6), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q6Element);
        await driver.executeScript("arguments[0].click();", q6Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q6Element); 
        await driver.sleep(1000);

        //faq 7
        const q7Element = await driver.wait(until.elementLocated(LOCATOR_FAQ_Q7), 10000);
        await driver.executeScript("arguments[0].scrollIntoView({block: 'center'});", q7Element);
        await driver.executeScript("arguments[0].click();", q7Element); 
        await driver.sleep(2000); 
        await driver.executeScript("arguments[0].click();", q7Element); 
        await driver.sleep(1000);
    });
    
    after(async function() {
        if (driver) { 
            await driver.quit();
        }
    });
});