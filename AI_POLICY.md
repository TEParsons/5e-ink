In keeping with the [ifixit manifesto](https://www.ifixit.com/Manifesto), I hold this truth to be self evident:

> If you can't fix it, you don't know it.

So while I may use AI for some things, I have no intention of turning effective ownership of this project over to Anthropic (or any other big tech firm) by relying on AI to write code I don't understand.

Aside from this, I'm making this app *for fun*, and just telling a bot "make me a D&D character sheet app for e-readers" is *boring*!

# Things I will use AI for

## Diagnosis

Claude in particular is pretty useful for figuring out where a bug is coming from. Most of the time, this will entail me pasting an error message and some relevant code snippets into it in the browser and asking "Why is this happening?". I *will never implement a solution without understanding what it's doing* - the output Claude spits out is only ever a guideline to be implemented properly by me.

## General advice

Unsurprisingly, the pattern-recognising plagiarism machine is very good at figuring out established conventions. I'm notorious for reinventing the wheel, so asking an AI whether a problem has been solved by someone else or what the established convention for something is has improved my code a lot.

For example, when I was making the ChipsCtrl I didn't know what to call it, so I took a screenshot of it and asked "what are these things called?". I'll also often ask stuff like "how do I update a local cache each time a JS object changes its value?" (this is how I learned about Proxy objects).

## Grunt work

Sometimes I want to change a load of values at once, and it's slightly more involved than a find-and-replace. This sort of thing I'm generally happy to let AI handle and, actually, mostly it's in my personal characters repo more than in the app itself (usually because I've changed the JSON schemas and want to update my characters to match). I still check its work in case it's got something very wrong, but if it's a "find-and-replace-plus" type operation I'm not *too* fussed about going through it with a fine toothed comb.

## General tune-ups

Sometimes I'll paste a whole section of code into Claude and ask it how I could do it better. Sometimes it gives me some rubbish that I'll reject it out of hand, sometimes it makes a genuine improvement and I'll take its suggestion. The important thing is it's always a suggestion.

# Things I won't use AI for

## Creativity

This is the fun part. I *like* figuring out how to represent data in a UI element, figuring out an aesthetic, thinking about the best way to describe D&D concepts as a JSON, etc.

AI is currently pretty bad at creative decisions, but even if it got better at it, I'm not going to pass this off to a bot because *I like doing it*.

## Writing code for me

Any code I get out of an AI, I'm not just going to blindly paste into the app because that's both irresponsible and boring. I always look it over, usually make changes, and *never commit code I don't understand or couldn't fix*
