'use client'

import { useState } from 'react';

export default function LikeButton(){
    const [likeCount, setLikeCount] = useState(0);

    function handleClick() {
        setLikeCount(likeCount + 1);
    }

    return <button onClick={handleClick}>Like({likeCount})</button>
}