export class Homepage {
    constructor(page) {
        this.page = page;
        //  this.datePlace = page.locator('xpath=//*[@id="main"]/main/div/section/div[1]/div/a');
            this.datePlace =page.locator('//*[@id="main"]/main/div/section/div[1]/div/a').first();
          this.panchang = page.locator("//p[@class='mt-0.5 font-np text-body-md text-text-secondary']");

            this.calendarDiv = page.locator('//*[@id="main"]/main/div/div[1]/div/div[2]');
             this.todayDate = this.calendarDiv.locator('a[aria-current="date"]');

            

            this.moreDetails = page.getByText("कार्यक्रम विवरण हेर्नुहोस्");

        //    
        

           this.verifyCalendardate = page.locator('xpath=//*[@id="main"]/main/div/div/aside[1]/div[1]/article/div[2]/div[2]/h1');
           this.naxetra = page.locator('//*[@id="main"]/main/div/div/aside[2]/section[1]/div[4]/div[1]/span[2]');
           this.yog = page.locator('//*[@id="main"]/main/div/div/aside[2]/section[1]/div[4]/div[2]/span[2]');
           this.chandra = page.locator('//*[@id="main"]/main/div/div/aside[2]/section[1]/div[4]/div[3]/span[2]');



    
    }

async getDateText() {
     return (await this.datePlace.textContent()).trim()
}

    async getPanchang() {
        return(await this.panchang.textContent()).trim()

    }

    async openCalendardatetoday() {
    
    await this.todayDate.click();
    await this.moreDetails.waitFor({ state: 'visible' });
    await this.moreDetails.click();
     }
     
    
    async getCalendarDate() {
        return(await this.verifyCalendardate.textContent()).trim()
    }   

    async cleanValue(locator) {
    const raw = await locator.textContent();
    return raw.split("·")[0].trim();
    }

    async getNakshatra() {
    return await this.cleanValue(this.naxetra);
}

async getYoga() {
    return await this.cleanValue(this.yog);
}
async getChandra() {
    return await this.cleanValue(this.chandra);

  } 
}
