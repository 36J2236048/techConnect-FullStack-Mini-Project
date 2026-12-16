import { Container, Row, Col, Button,Card,CardBody, Collapse, Accordion, AccordionItem, AccordionHeader, AccordionBody } from "reactstrap"; //import the Reactstrap Components
import { useEffect } from "react"; //import useEffect from react
import { useState } from "react";
import ph1 from '../Images/ph1.png';
import ph2 from '../Images/ph2.png';
import ph3 from '../Images/ph3.png';

const Home = () => {

 useEffect(() => {
  //Define a variable to track the current slide number
    let slideIndex = 0;

    //Call function for the first time to start the slideshow
    showSlides();

    function showSlides() {
      let i;
      //fetch all elements with the class name "mySlides" from the page
      let slides = document.getElementsByClassName("mySlides");
      
      // if slides aren't on screen yet, stop execution
      if (slides.length === 0) return; 
      
      //loop through all slides to hide them from the screen
      for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }
      
      //move to the next slide
      slideIndex++;

      //If reaching the end of the slides, reset back to fisrt slide
      if (slideIndex > slides.length) {
        slideIndex = 1;
      }
      
      //Display only the current active slide
      slides[slideIndex - 1].style.display = "block";
      
      //Automatically recall tthe function every 1000 milliseconds (1 second)
      setTimeout(showSlides,2000);
    }
  }, []);

  //FAQs(Frequent Asked Questions)
    //controls whether the main FAQ panel is visible or hidden.
    const [isFaqOpen, setIsFaqOpen] = useState(false);

    //controls which individual question inside the accordion is expanded.
    const [openQuestion, setopenQuestion] = useState('1');
    const toggleFaqPanel = () => setIsFaqOpen(!isFaqOpen);
    const toggleQuestion = (id) => {
      setopenQuestion(openQuestion === id ? '' : id);
  }

  return (
    <>
      <Container>

        <Row>
          <Col md={6}>
          
          </Col>
          <Col md={10}>
             <div className="slideshow-container">
             <div className="mySlides">
             <img src={ph1}></img>
            </div>

            <div className="mySlides">
            <img src={ph2}></img>
            </div>

            <div className="mySlides">
            <img src={ph3}></img>
            </div>
       </div>
       </Col>
       </Row>
       {/* Successful Projects */}

        <div className="projects-section">

          <h2> Successful Projects</h2>

          <Row>

            <Col md="6">

              <Card className="project-card">

                <CardBody>

                  <h3>Cyber Security Project</h3>

                  <p>
                    The White Hat Team
                  </p>

                  <p>
                    Completed: 2024
                  </p>

                </CardBody>

              </Card>

            </Col>


            

          </Row>

          <div style={{position: 'fixed', left: '20px', top: '120px', zIndex: 1050, width: '320px'}}>
            {/* Main Toggle Button */}
          <Button className="FAQs" onClick={toggleFaqPanel}>
            {isFaqOpen ? 'Hide FAQs' : 'FAQs'}
           </Button>

           {/*Collapsible FAQ Box */}
           <Collapse isOpen={isFaqOpen} className="mt-2">
           <Card className="shadow border-primary">
            <CardBody className="p-2">

              <h6 className="fw-bold mb-2 px-1">
                Frequently Asked Questions
              </h6>

              <Accordion open={openQuestion}
              toggle={toggleQuestion}>

                <AccordionItem>
                  <AccordionHeader targetId="1">
                    How can I create an account?
                  </AccordionHeader>
                  <AccordionBody accordionId="1">
                    By clicking sign up here which is available in the login page it will navigate you to sign up page.
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem>
                  <AccordionHeader targetId="2">
                    How can I create team ?
                  </AccordionHeader>
                  <AccordionBody accordionId="2">
                    By clicking the button add team which is available in the teams page
                  </AccordionBody>
                </AccordionItem>

                
                <AccordionItem>
                  <AccordionHeader targetId="3">
                    How can I upload my project ?
                  </AccordionHeader>
                  <AccordionBody accordionId="3">
                    By clicking the button upload which is available inside your team
                  </AccordionBody>
                </AccordionItem>

              </Accordion>
            </CardBody>
           </Card>
           </Collapse>
          </div>
      
        </div>
       </Container>
    </>
  );
};
export default Home;
