const measege=document.querySelector('.measege')
const chat=document.querySelector('.main_chat')
const send=document.querySelector('.send')
const more=document.querySelector('.more')
const cub=document.querySelector('.cub')
const ch_img=document.querySelector('.ch_img') 
const cub_img=document.querySelector('.cub_img')
const photo=document.querySelector('.photo')
let use=document.querySelectorAll('.user h4')
const search=document.querySelector('.search')
let message_gl=document.querySelectorAll('.message_gl')
const ch_search=document.querySelector('.ch_search')
const my_mesages=document.querySelector('.my_mesages')
let my_message = localStorage.getItem('my_message') 
? JSON.parse(localStorage.getItem('my_message')) 
: []
let defolt_mesage=[
    {
        message:`<p class="bl_txt">@pierrhack I did for 6 days in Iceland</p>`,
        name:'Jeshua Stout',
        data:'6:38 PM',
        data_p_d:'Monday, October 21st',
        _id: 'id1',
        img:'img/chat/1.png'
    }
    ,
    {
        message:`<p class="n_txt">
        Which country to visit next? This is a photo with my friends - celebrating in Bali
        <img class="emojy" src="img/chat/s1.png">
        </p>
        <p class="bl_txt">
            my-top-places.jpg
        </p>
        <img src="img/chat/img.png" alt="">`,
        name:'Harold Adams',
        data:'5:02 PM',
        data_p_d:'Monday, October 22nd',
        _id: 'id2',
        img:'img/chat/2.png'
    }
    ,
    {
        message:`<p class="bl_txt">
        @har_adams wow it’s amazing, I want to buy a van and travelling next year
        <img class="emojy" src="img/chat/s2.png">
        </p>`,
        name:'Aada Laine',
        data:'11:54 AM',
        data_p_d:'Yersterday',
        _id: 'id3',
        img:'img/chat/3.png'
    }
    ,
    {
        message:`<p class="n_txt">
        Working from a van in Australia isn’t feasible if you need internet. It may have improved over the last years but I spent some time in a camper van around Tasmania and internet was a real problem (and Tasmania is tiny compared to the rest of the country).
        </p>`,
        name:'Nala Hester',
        data:'11:54 AM',
        data_p_d:'Today',
        _id: 'id4',
        img:'img/chat/4.png'
    }
    ,
    {
        message:`<p class="n_txt">
        <span class="bl_txt">@aa_da </span>
        What's the reason for the van? Saving money or just like to get outside? If you've got a stable source of income you could always do some short term Airbnbs + buy a truck/topper, build a platform in the back. That way you can always convert it back to a truck and sleep in an apartment if you want.
        </p>`,
        name:'Ramon Bateman',
        data:'11:59 AM',
        data_p_d:'Today',
        _id: 'id5',
        img:'img/chat/5.png'
    }
]

const id = ()=> 'id'+my_message.length
const create_message =(message,name)=> ({
        message,
        format: 'text',
        name,
        data : `${new Date().getHours()}:${new Date().getMinutes()>=10?new Date().getMinutes():'0'+new Date().getMinutes()}`, //?
        data_p_d:` ${new Date().getDate()}.${(new Date().getMonth()+1)}`,
        _id: id(),
        img : localStorage.getItem('curimg') || 'img/chat/2.png'
})

const push_new_message = (message)=>{
    my_message.push(create_message(message, localStorage.getItem('cur_name') || 'Harold Adams'))
    set_local_my_message()
}

const set_local_my_message = ()=>{
    localStorage.setItem('my_message', JSON.stringify(my_message))
}

// Older versions stored message text inside a <p> element. Read it as text,
// never as live HTML, so existing messages cannot inject markup.
const messageText = item => {
    if (item.format === 'text') return String(item.message ?? '');
    const template = document.createElement('template');
    template.innerHTML = String(item.message ?? '');
    return template.content.textContent;
};
const escapeText = value => {
    const element = document.createElement('div');
    element.textContent = String(value ?? '');
    return element.innerHTML;
};
const safeAvatar = value => {
    const match = String(value || '').match(/(?:^|\/)img\/chat\/([123]\.png)$/);
    return match ? `img/chat/${match[1]}` : 'img/chat/2.png';
};
const renderMessage = item => `
    <div class="date"><div class="message_gl">
        <img src="${safeAvatar(item.img)}" class="chatp" alt="">
        <div class="message"><div class="user">
            <h4>${escapeText(item.name || 'Harold Adams')}</h4>
            <h6>${escapeText(item.data)}</h6>
        </div><div class="message_cont"><p class="n_txt">${escapeText(messageText(item))}</p></div></div>
    </div><div class="container_date_p"><p class="data_p">${escapeText(item.data_p_d)}.${escapeText(item.data)}</p></div></div>`;
const renderMessages = () => {
    const query = search.value.toLowerCase();
    my_mesages.innerHTML = my_message.filter(item =>
        String(item.name || 'Harold Adams').toLowerCase().includes(query) ||
        messageText(item).toLowerCase().includes(query)
    ).map(renderMessage).join('');
    document.querySelector('.defoult').innerHTML = defolt_mesage
        .filter(item => item.name.toLowerCase().includes(query) ||
            messageText(item).toLowerCase().includes(query))
        .map(item => `<div class="date"><div class="message_gl">
            <img src="${item.img}" class="chatp" alt=""><div class="message">
            <div class="user"><h4>${item.name}</h4><h6>${item.data}</h6></div>
            <div class="message_cont">${item.message}</div></div></div>
            <div class="container_date_p"><p class="data_p">${item.data_p_d}</p></div></div>`).join('');
    chat.scrollTop = chat.scrollHeight;
};
// Keep the initial markup intact until a search is performed.
my_mesages.innerHTML = my_message.map(renderMessage).join('');
chat.scrollTop = chat.scrollHeight;
const sendMessage = () => {
    if (!measege.value.trim()) return;
    push_new_message(measege.value);
    search.value = '';
    renderMessages();
    measege.value = '';
    send.innerHTML = '';
};
measege.addEventListener('input', () => {
    send.innerHTML = measege.value.trim() ? '<button class="b_send">Send</button>' : '';
    const button = send.querySelector('.b_send');
    if (button) button.addEventListener('click', sendMessage);
});
measege.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); sendMessage(); }
});
search.addEventListener('input', renderMessages);

//class //js
