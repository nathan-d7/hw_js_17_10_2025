console.log('Features 1#1');

let html = document.documentElement;
html.setAttribute('lang', 'en');

let head = document.head;
let metaLang = document.createElement('meta');
metaLang.setAttribute('charset', 'UTF-8');

let pageTitle = document.createElement('title');
pageTitle.innerText = 'Features 1#1';

let style = document.createElement('style');

head.append(metaLang, pageTitle, style);

let body = document.body;
let featuresSect = document.createElement('section');
featuresSect.setAttribute('id', 'features-section');

let featuresBlock = document.createElement('div');
featuresBlock.className = 'features__block';

let featuresTitle = document.createElement('h2');
featuresTitle.className = 'features__title';
featuresTitle.innerHTML = 'Features';

let featuresOpts = document.createElement('ul');
featuresOpts.className = 'features__opts';

let optsItem = document.createElement('li');
optsItem.className = 'features__opts-item';

let optsItemIco = document.createElement('div');
optsItemIco.className = 'features__opts-ico';
optsItemIco.classList.add('opts-ico1');

let h3OptsItem = document.createElement('h3');
h3OptsItem.className = 'features__opts-name';
h3OptsItem.innerText = 'Various Aspects';

let optsItemDesc = document.createElement('p');
optsItemDesc.className = 'features__opts-desc';

optsItemDesc.innerText = 'If you’ve hung around kids at all in the last few years, you know they love YouTube, even though the video site is only supposed to be for people 13 and up. Now, Google is planning to roll out a YouTube app specifically aimed at kids.';

optsItem.append(optsItemIco, h3OptsItem, optsItemDesc);

let optsItem2 = optsItem.cloneNode(true);
let optsItemIco2 = optsItem2.querySelector('div');
optsItemIco2.classList.add('opts-ico2');
optsItemIco2.classList.remove('opts-ico1');
optsItem2Title = optsItem2.querySelector('h3');
let optsItem2Desc = optsItem2.querySelector('p');

optsItem2Title.innerText = 'Making Project'
optsItem2Desc.innerText = 'The State Department announced new policies Tuesday stipulating that U.S. drones can only be exported through government programs and that the receiving country needs to agree to certain conditions about what the drone will be used for.';

let optsItem3 = optsItem.cloneNode(true);
let optsItemIco3 = optsItem3.querySelector('div');
optsItemIco3.classList.add('opts-ico3');
optsItemIco3.classList.remove('opts-ico1');
optsItem3Title = optsItem3.querySelector('h3');
let optsItem3Desc = optsItem3.querySelector('p');

optsItem3Title.innerText = 'Who needs Siperian'
optsItem3Desc.innerText = 'The U.S. has succeeded in embedding virtually untouchable implants that are capable of spying on and even damaging foreign computer networks, according to a new report from a Russian cybersecurity company.';

let featuresLink = document.createElement('a');
featuresLink.className = 'features__link';
featuresLink.innerText = 'Learn More';
featuresLink.setAttribute('href', '#');

// добавляем все созданные элементы в документ

featuresOpts.append(optsItem, optsItem2, optsItem3);
featuresBlock.append(featuresTitle, featuresOpts, featuresLink);
featuresSect.append(featuresBlock);

let script = document.querySelector('script[src^="scripts"]');
script.before(featuresSect);

// стили для features__title

featuresTitle.style.fontFamily = 'Arvo, serif';
featuresTitle.style.fontSize = '60px';
featuresTitle.style.color = '#fff';
featuresTitle.style.marginBottom = '60px';


style.innerHTML = `

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    #features-section {
        
        height: 100vh;
        background: url('images/features_bg.png') no-repeat center top 100% / cover;
        display: flex;
        align-items: center;
    }

    .features__block {
        width: 70%;
        margin: 0 auto;
        text-align: center;
    }

    .features__opts {
        list-style: none;
        display: flex;
        margin-bottom: 50px;
        gap: 80px;
    }

    .features__opts-item {
       flex: 1 1;
       display: flex;
       flex-direction: column;
       align-items: center;
    }

    .features__opts-ico {
        width: 80px;
        height: 80px;
        background-color: #49A8AA;
        margin-bottom: 12px;
        border-radius: 50%;
    }

    .features__opts-ico.opts-ico1 {
        background-image: url(images/pencil_ico.png);
        background-repeat: no-repeat;
        background-position: center;
    }

    .features__opts-ico.opts-ico2 {
        background-image: url(images/game_controller_ico.png);
        background-repeat: no-repeat;
        background-position: center;
    }

    .features__opts-ico.opts-ico3 {
        background-image: url(images/upload_ico.png);
        background-repeat: no-repeat;
        background-position: center;
    }

    .features__opts-name {
        font-family: "Montserrat", sans-serif;
        font-size: 12px;
        font-weight: bold;
        letter-spacing: 2.5px;
        text-transform: uppercase;
        color: #fff;
        margin-bottom: 10px;
    }

    .features__opts-desc {
        font-family: "Open Sans", sans-serif;
        font-size: 12px;
        font-weight: 200;
        line-height: 1.8;
        color: #fff;
    }

    .features__link {
        text-decoration: none;
        font-family: "Montserrat", sans-serif;
        font-size: 12px;
        font-weight: bold;
        color: #4C4C4C;
        text-transform: uppercase;
        letter-spacing: 2.5px;
        padding: 20px 60px;
        background-color: #FFC80A;
        border-radius: 50px;
        cursor: pointer;
    }



`;